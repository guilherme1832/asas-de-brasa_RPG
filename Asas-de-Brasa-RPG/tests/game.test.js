import test from 'node:test';
import assert from 'node:assert/strict';
import { applyChoice, calculateLevel, createInitialState, loadGame, resolveCombatTurn, saveGame, STORAGE_KEY } from '../js/game.js';
import { SCENES } from '../js/story.js';

test('a nova aventura começa com atributos dentro dos limites', () => {
  const state = createInitialState();
  assert.equal(state.scene, 'opening');
  assert.equal(state.playerHp, 36);
  assert.equal(state.potions, 2);
});
test('uma escolha atualiza cena, experiência, vínculo e diário', () => {
  const next = applyChoice(createInitialState(), SCENES.opening.choices[0]);
  assert.equal(next.scene, 'trail');
  assert.equal(next.xp, 10);
  assert.equal(next.journal.length, 2);
});
test('nível cresce a cada 100 pontos de experiência', () => {
  assert.deepEqual(calculateLevel(99), { level: 1, xpInLevel: 99 });
  assert.deepEqual(calculateLevel(100), { level: 2, xpInLevel: 0 });
});
test('combate reduz vigor do oponente e do jogador', () => {
  const next = resolveCombatTurn({ ...createInitialState(), scene: 'cave' }, 'attack');
  assert.equal(next.enemyHp, 22);
  assert.equal(next.playerHp, 32);
  assert.equal(next.combatTurn, 1);
});
test('poção cura até o máximo e consome exatamente um frasco', () => {
  const next = resolveCombatTurn({ ...createInitialState(), scene: 'cave', playerHp: 30 }, 'potion');
  assert.equal(next.playerHp, 32);
  assert.equal(next.potions, 1);
});
test('vitória encerra o capítulo e registra a recompensa', () => {
  const next = resolveCombatTurn({ ...createInitialState(), scene: 'cave', enemyHp: 7 }, 'attack');
  assert.equal(next.scene, 'ending');
  assert.equal(next.ending, true);
  assert.equal(next.questSteps, 3);
  assert.equal(next.xp, 40);
});
test('save inválido retorna um estado novo sem interromper o jogo', () => {
  const storage = { getItem: () => '{json quebrado' };
  assert.equal(loadGame(storage).scene, 'opening');
  assert.equal(STORAGE_KEY, 'asas-de-brasa.save.v1');
});

test('nome e apresentação do personagem permanecem salvos após recarregar', () => {
  let contents = null;
  const storage = { getItem: () => contents, setItem: (_key, value) => { contents = value; } };
  const state = { ...createInitialState(), name: 'Alex', gender: 'masculino' };
  saveGame(state, storage);
  const loaded = loadGame(storage);
  assert.equal(loaded.name, 'Alex');
  assert.equal(loaded.gender, 'masculino');
});
