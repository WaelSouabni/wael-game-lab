// Tests du cloisonnement local des progressions par profil enfant.
const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const source = fs.readFileSync(
  path.join(__dirname, '..', 'assets', 'js', 'funis-progression.js'),
  'utf8'
);
const values = new Map();
const events = [];
const window = {
  localStorage: {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: key => values.delete(key)
  },
  dispatchEvent: event => events.push(event)
};
const document = { documentElement: { lang: 'fr' } };
class CustomEvent {
  constructor(type, options) {
    this.type = type;
    this.detail = options && options.detail;
  }
}
vm.runInNewContext(source, { window, document, CustomEvent });

const progress = window.FunisProgress;
const LEGACY_KEY = 'funislearn-progress-v1';
const ACTIVE_KEY = 'funislearn-active-profile-v1';

function test(name, fn) {
  fn();
  console.log('ok - ' + name);
}

test('le profil par défaut conserve les anciennes progressions', () => {
  const legacy = { calcul: { unlocked: 3, completed: [1, 2] } };
  values.set(LEGACY_KEY, JSON.stringify(legacy));
  progress.setActiveProfileId('default');
  assert.deepStrictEqual(
    JSON.parse(JSON.stringify(progress.getAllProgress())),
    legacy
  );
});

test('un profil enfant possède un espace de progression distinct', () => {
  progress.setActiveProfileId('child-a');
  assert.strictEqual(progress.getActiveProfileId(), 'child-a');
  assert.deepStrictEqual(
    JSON.parse(JSON.stringify(progress.getAllProgress())),
    {}
  );
  values.set(LEGACY_KEY + ':child-a', JSON.stringify({
    calcul: { unlocked: 2, completed: [1] }
  }));
  assert.strictEqual(progress.getAllProgress().calcul.unlocked, 2);
});

test('changer de profil ne mélange pas les résultats', () => {
  progress.setActiveProfileId('child-b');
  assert.deepStrictEqual(
    JSON.parse(JSON.stringify(progress.getAllProgress())),
    {}
  );
  assert.strictEqual(progress.getAllProgress('child-a').calcul.unlocked, 2);
});

test('revenir au profil par défaut retrouve les données historiques', () => {
  progress.setActiveProfileId('default');
  assert.strictEqual(progress.getActiveProfileId(), 'default');
  assert.strictEqual(progress.getAllProgress().calcul.unlocked, 3);
  assert.strictEqual(values.has(ACTIVE_KEY), false);
});

test('le changement de profil émet un événement', () => {
  progress.setActiveProfileId('child-c');
  const event = events[events.length - 1];
  assert.strictEqual(event.type, 'funis:profile-changed');
  assert.strictEqual(event.detail.profileId, 'child-c');
});

test('un identifiant invalide est refusé', () => {
  assert.strictEqual(progress.setActiveProfileId('child A'), false);
  assert.strictEqual(progress.getActiveProfileId(), 'child-c');
});

console.log('6 tests de profils réussis');
