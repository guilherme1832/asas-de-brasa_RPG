import { getScene } from './game.js';

const $ = (selector) => document.querySelector(selector);
const text = (selector, value) => { const element = $(selector); if (element) element.textContent = value; };
const safe = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function render(state, onChoice) {
  const scene = getScene(state.scene);
  const profession = state.gender === 'masculino' ? 'cartógrafo' : 'cartógrafa';
  const role = state.gender === 'masculino' ? 'AVENTUREIRO' : 'AVENTUREIRA';
  $('#storyTitle').closest('.story-card').classList.toggle('is-hidden', Boolean(scene.ending));
  text('#chapterLabel', scene.title); text('#chapterNumber', scene.chapter); text('#locationLabel', scene.location); text('#storyType', scene.type); text('#storyTitle', scene.title); text('#dayLabel', `DIA ${state.day}`);
  $('#storyBody').innerHTML = scene.body.map((paragraph) => `<p>${paragraph.replaceAll('{{name}}', safe(state.name)).replaceAll('{{profession}}', profession)}</p>`).join('');
  text('#characterDisplayName', state.name);
  text('#characterAvatar', state.name.trim().charAt(0).toUpperCase());
  text('#characterRole', role);
  text('#characterDescription', state.gender === 'masculino' ? 'Explorador das trilhas antigas' : 'Exploradora das trilhas antigas');
  text('#playerAvatar', state.name.trim().charAt(0).toUpperCase());
  $('#playerAvatar').setAttribute('aria-label', `Ficha de ${state.name}`);
  text('#journalSignature', `— anotações de ${state.name}`);
  $('#characterName').value = state.name;
  document.querySelectorAll('input[name="gender"]').forEach((input) => { input.checked = input.value === state.gender; });
  text('#questTitle', state.ending ? 'Missão concluída' : 'O chamado da montanha');
  text('#questDescription', state.ending ? 'A sentinela liberou o caminho até o observatório.' : 'Descubra a origem do estranho brilho que surgiu na serra.');
  text('#questStatusLabel', state.ending ? 'CAPÍTULO CONCLUÍDO' : 'MISSÃO ATUAL');
  text('#questRewardLabel', state.ending ? 'RECOMPENSA RECEBIDA' : 'RECOMPENSA');
  text('#questProgressText', `${state.questSteps} / 3`); $('#questProgress').style.width = `${(state.questSteps / 3) * 100}%`;
  text('#bondText', `${state.bond}%`); text('#bondStat', `${state.bond}%`); text('#dragonHp', state.dragonHp); text('#playerHp', state.playerHp); text('#playerBond', `${state.bond}%`); text('#playerPower', 9 + Math.floor((state.level - 1) * 1.5)); text('#potionCount', state.potions); text('#inventoryPotions', `×${state.potions}`); text('#levelValue', state.level); text('#xpValue', `${state.xpInLevel} / 100 XP`); $('#xpProgress').style.width = `${state.xpInLevel}%`;
  $('#choices').innerHTML = ''; $('#choices').classList.toggle('is-hidden', Boolean(scene.combat || scene.ending)); $('#storyPrompt').classList.toggle('is-hidden', Boolean(scene.ending)); $('#combatPanel').classList.toggle('is-hidden', !scene.combat); $('#endingCard').classList.toggle('is-hidden', !scene.ending);
  scene.choices?.forEach((choice, index) => { const button = document.createElement('button'); button.className = 'choice-button'; button.type = 'button'; button.innerHTML = `<span class="choice-icon">${safe(choice.icon)}</span><span><b>${safe(choice.label)}</b><small>${safe(choice.detail)}</small></span><span class="choice-arrow">›</span>`; button.addEventListener('click', () => onChoice(index)); $('#choices').append(button); });
  $('#enemyHealthBar').style.width = `${(state.enemyHp / 30) * 100}%`; text('#enemyHealthText', `${state.enemyHp} / 30`); text('#combatLog', state.combatLog || 'A criatura bloqueia o caminho. Escolha como agir.'); text('#potionLabel', state.potions ? `Recupera vigor · ${state.potions} restante(s)` : 'Você está sem poções'); $('#potionButton').disabled = state.potions < 1;
  text('#endingText', `Você e Brasa atravessaram a névoa juntos. Seu vínculo chegou a ${state.bond}% e a sentinela deixou um pingente antigo como agradecimento. O mapa agora aponta para além das montanhas. A aventura continua...`);
  renderJournal(state.journal); text('#dragonPower', Math.floor(state.bond / 10) + 6);
}

function renderJournal(entries) { $('#journalEntries').innerHTML = entries.map((entry) => `<article class="journal-entry"><span>${safe(entry.location)}</span><h3>${safe(entry.title)}</h3><p>${safe(entry.detail)}</p></article>`).join(''); }

export function setView(viewName) {
  document.querySelectorAll('.view').forEach((view) => view.classList.remove('is-visible'));
  document.querySelectorAll('.nav-item').forEach((item) => item.classList.toggle('is-active', item.dataset.view === viewName));
  const target = document.querySelector(`#${viewName}View`); if (target) target.classList.add('is-visible'); window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function showToast(message) {
  const toast = $('#toast'); toast.textContent = message; toast.classList.add('is-visible'); window.clearTimeout(showToast.timer); showToast.timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
}
