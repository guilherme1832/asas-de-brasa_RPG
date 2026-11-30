import { JOURNAL_START, SCENES } from './story.js';

export const STORAGE_KEY = 'asas-de-brasa.save.v1';
export const MAX_PLAYER_HP = 36;
export const MAX_DRAGON_HP = 24;
export const ENEMY_MAX_HP = 30;

export function createInitialState() {
  return { scene: 'opening', name: 'Lyra', gender: 'feminino', xp: 0, xpInLevel: 0, level: 1, playerHp: MAX_PLAYER_HP, dragonHp: MAX_DRAGON_HP, bond: 12, potions: 2, enemyHp: ENEMY_MAX_HP, combatTurn: 0, combatLog: '', day: 1, questSteps: 0, journal: [JOURNAL_START], ending: false };
}

export function loadGame(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const saved = JSON.parse(raw);
    if (!saved || !SCENES[saved.scene] || typeof saved.xp !== 'number') return createInitialState();
    const initialState = createInitialState();
    const savedName = typeof saved.name === 'string' ? saved.name.trim().slice(0, 18) : initialState.name;
    const savedGender = ['feminino', 'masculino'].includes(saved.gender) ? saved.gender : initialState.gender;
    return { ...initialState, ...saved, name: savedName.length >= 2 ? savedName : initialState.name, gender: savedGender };
  } catch { return createInitialState(); }
}

export function saveGame(state, storage = globalThis.localStorage) {
  try { storage?.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* O jogo continua jogável sem armazenamento. */ }
}

export function applyChoice(state, choice) {
  if (!choice || !SCENES[choice.next]) return state;
  const currentScene = SCENES[state.scene];
  const next = { ...state, scene: choice.next, xp: state.xp + (choice.xp ?? 0), potions: state.potions + (choice.potion ?? 0), bond: Math.min(100, state.bond + (choice.bond ?? 0)), questSteps: Math.min(2, state.questSteps + (['trail', 'clearing'].includes(choice.next) ? 1 : 0)), journal: choice.journal ? [{ title: choice.journalTitle ?? currentScene.title, detail: choice.journal, location: `DIA ${state.day} · ${currentScene.location.toUpperCase()}` }, ...state.journal] : state.journal };
  return { ...next, ...calculateLevel(next.xp) };
}

export function calculateLevel(xp) { return { level: Math.floor(xp / 100) + 1, xpInLevel: xp % 100 }; }

export function resolveCombatTurn(state, action) {
  if (!['attack', 'bond', 'potion'].includes(action) || state.scene !== 'cave' || state.enemyHp <= 0) return state;
  if (action === 'potion' && state.potions < 1) return { ...state, combatLog: 'Sua mochila está sem poções.' };
  let enemyHp = state.enemyHp; let playerHp = state.playerHp; let dragonHp = state.dragonHp; let bond = state.bond; let potions = state.potions; let playerAction;
  if (action === 'attack') { const damage = 7 + Math.floor(state.level * 1.5); enemyHp = Math.max(0, enemyHp - damage); playerAction = `Você encontrou uma abertura e causou ${damage} pontos de dano.`; }
  else if (action === 'bond') { const damage = 5 + Math.floor(bond / 12); enemyHp = Math.max(0, enemyHp - damage); bond = Math.min(100, bond + 3); dragonHp = Math.max(0, dragonHp - 1); playerAction = `Brasa soltou uma faísca controlada: ${damage} pontos de dano. O vínculo cresceu.`; }
  else { const healed = Math.min(14, MAX_PLAYER_HP - playerHp); if (healed === 0) return { ...state, combatLog: 'Seu vigor já está no máximo.' }; playerHp += healed; potions -= 1; playerAction = `A poção recuperou ${healed} pontos de vigor.`; }
  if (enemyHp === 0) { const xp = state.xp + 40; return { ...state, enemyHp, playerHp, dragonHp, bond, potions, xp, ...calculateLevel(xp), questSteps: 3, ending: true, scene: 'ending', journal: [{ title: 'A névoa se dissipou', detail: 'A sentinela abriu caminho. O observatório guarda uma resposta e uma nova pergunta.', location: 'DIA 1 · OBSERVATÓRIO ANTIGO' }, ...state.journal], combatLog: `${playerAction} A sentinela se desfez em névoa. O caminho está livre!` }; }
  const enemyDamage = 4 + (state.combatTurn % 3); playerHp = Math.max(0, playerHp - enemyDamage);
  return { ...state, enemyHp, playerHp, dragonHp, bond, potions, combatTurn: state.combatTurn + 1, combatLog: `${playerAction} A sentinela respondeu com ${enemyDamage} pontos de impacto.` };
}

export function getScene(sceneId) { return SCENES[sceneId] ?? SCENES.opening; }
