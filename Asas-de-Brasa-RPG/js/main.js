import { applyChoice, createInitialState, getScene, loadGame, resolveCombatTurn, saveGame } from './game.js';
import { setView, render, showToast } from './ui.js';

let state = loadGame();
function update() { render(state, chooseSceneOption); saveGame(state); }
function chooseSceneOption(index) { const choice = getScene(state.scene).choices?.[index]; if (!choice) return; state = applyChoice(state, choice); update(); }
function chooseCombatAction(action) { const previousLevel = state.level; state = resolveCombatTurn(state, action); update(); if (state.level > previousLevel) showToast(`Novo nível desbloqueado: ${state.level}`); }

document.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => setView(button.dataset.view)));
document.querySelector('#characterForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const values = new FormData(event.currentTarget);
  const name = String(values.get('name') ?? '').trim();
  const gender = values.get('gender');
  if (name.length < 2 || name.length > 18) {
    showToast('Use um nome com 2 a 18 caracteres.');
    return;
  }
  if (!['feminino', 'masculino'].includes(gender)) return;
  state = { ...state, name, gender };
  update();
  showToast('Personagem atualizado!');
});
document.querySelector('#attackButton').addEventListener('click', () => chooseCombatAction('attack'));
document.querySelector('#bondButton').addEventListener('click', () => chooseCombatAction('bond'));
document.querySelector('#potionButton').addEventListener('click', () => chooseCombatAction('potion'));
document.querySelector('#resetGame').addEventListener('click', () => {
  if (!window.confirm('Recomeçar a jornada? Seu progresso salvo será apagado.')) return;
  state = createInitialState(); saveGame(state); setView('adventure'); update(); showToast('Uma nova jornada começou.');
});
document.querySelector('#replayButton').addEventListener('click', () => { state = createInitialState(); setView('adventure'); update(); });
update();
