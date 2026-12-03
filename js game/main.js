const $logs = document.querySelector('#logs');

const character = {
  name: 'Pikachu',
  defaultHP: 100,
  damageHP: 100,
  elHP: document.getElementById('health-character'),
  elProgressbar: document.getElementById('progressbar-character'),
  renderHP,
  changeHP,
};

const enemy = {
  name: 'Charmander',
  defaultHP: 100,
  damageHP: 100,
  elHP: document.getElementById('health-enemy'),
  elProgressbar: document.getElementById('progressbar-enemy'),
  renderHP,
  changeHP,
};

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function renderHP() {
  const { damageHP, defaultHP, elHP, elProgressbar } = this;
  const percent = (damageHP / defaultHP) * 100;

  elHP.innerText = `${damageHP} / ${defaultHP}`;
  elProgressbar.style.width = `${percent}%`;

  elProgressbar.classList.remove('low', 'critical');
  if (percent < 20) {
    elProgressbar.classList.add('critical');
  } else if (percent < 60) {
    elProgressbar.classList.add('low');
  }
}

function generateLog(firstPerson, secondPerson, damage) {
  const { name: firstName, damageHP, defaultHP } = firstPerson;
  const { name: secondName } = secondPerson;

  const template = logs[random(0, logs.length - 1)];
  const actionText = template
    .replace('[ПЕРСОНАЖ №1]', firstName)
    .replace('[ПЕРСОНАЖ №2]', secondName);

  return `${actionText} -${damage} [${damageHP}/${defaultHP}]`;
}

function addLogToDOM(text) {
  if (!$logs) return;

  const $p = document.createElement('p');
  $p.innerText = text;
  $logs.insertBefore($p, $logs.children[0]);
}

function changeHP(count) {
  const attacker = this === character ? enemy : character;
  const actualDamage = Math.min(count, this.damageHP);

  this.damageHP -= actualDamage;

  if (this.damageHP <= 0) {
    this.damageHP = 0;
    this.renderHP();
    addLogToDOM(generateLog(this, attacker, actualDamage));
    alert(`Бедный ${this.name} проиграл бой!`);
    disableButtons();
    return;
  }

  this.renderHP();
  addLogToDOM(generateLog(this, attacker, actualDamage));
}

function disableButtons() {
  const btnKick = document.getElementById('btn-kick');
  const btnSpecial = document.getElementById('btn-special');

  if (btnKick) btnKick.disabled = true;
  if (btnSpecial) btnSpecial.disabled = true;
}

function makeKick({ enemyMin, enemyMax, charMin = 5, charMax = 20 }) {
  enemy.changeHP(random(enemyMin, enemyMax));

  if (enemy.damageHP > 0) {
    character.changeHP(random(charMin, charMax));
  }
}

character.renderHP();
enemy.renderHP();

const $btnKick = document.getElementById('btn-kick');
if ($btnKick) {
  $btnKick.addEventListener('click', function () {
    makeKick({ enemyMin: 10, enemyMax: 25 });
  });
}

const $btnSpecial = document.getElementById('btn-special');
if ($btnSpecial) {
  $btnSpecial.addEventListener('click', function () {
    makeKick({ enemyMin: 20, enemyMax: 40, charMin: 10, charMax: 25 });
  });
}