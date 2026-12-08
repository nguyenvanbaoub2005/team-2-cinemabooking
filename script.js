const SINGLE_ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
const SEATS_PER_ROW = 10;
const ROW_PRICE = { A: 5, B: 5, C: 7, D: 7, E: 7, F: 5, G: 5, H: 5, I: 5 };
const VIP_ROWS = ['C', 'D', 'E'];
const VIP_SEATS = [];
VIP_ROWS.forEach((row) => {
  for (let n = 1; n <= SEATS_PER_ROW; n++) VIP_SEATS.push(row + n);
});
const FREE_SAMPLE_SEATS = ['C5', 'D9'];
const COUPLE_PRICE = 10;
const COUPLE_SEATS = ['J1-J2', 'J3-J4', 'J5-J6', 'J7-J8', 'J9-J10'];

const COMBOS = [
  { name: 'Popcorn Sweet - Pepsi', price: 4, image: 'images/combo-pepsi.svg' },
  { name: 'Popcorn Sweet - Coca', price: 4, image: 'images/combo-coca.svg' },
  { name: 'Couple Sweet - Crush', price: 6, image: 'images/combo-crush.svg' },
];

const INITIAL_BOOKED = [
  'F6', 'F7', 'F9', 'G7', 'H7', 'H8', 'I5', 'I7',
  'J5-J6', 'J7-J8', 'J9-J10',
];
for (const row of ['A', 'B', 'C', 'D', 'E']) {
  for (let n = 1; n <= SEATS_PER_ROW; n++) {
    const code = row + n;
    if (!FREE_SAMPLE_SEATS.includes(code)) INITIAL_BOOKED.push(code);
  }
}

let storageKey = '';
function loadBooked() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) return new Set(saved);
  } catch (e) {}
  return isFirstDate() ? new Set(INITIAL_BOOKED) : new Set();
}
function isFirstDate() {
  const options = Array.from(document.querySelectorAll('#date-options .option'));
  return options.findIndex((o) => o.classList.contains('active')) === 0;
}
let bookedSeats = new Set(INITIAL_BOOKED);

function createSeat(code, type, price, booked, wide) {
  const seat = document.createElement('div');
  seat.className = 'seat ' + (booked ? 'booked' : type) + (wide ? ' wide' : '');
  seat.dataset.seat = code;

  const name = document.createElement('span');
  name.textContent = code;
  const cost = document.createElement('small');
  cost.textContent = '$' + price;

  seat.append(name, cost);
  return seat;
}

function renderSeatMap() {
  const map = document.getElementById('seat-map');
  map.innerHTML = '';

  SINGLE_ROWS.forEach((rowLabel) => {
    const row = document.createElement('div');
    row.className = 'row';
    for (let n = 1; n <= SEATS_PER_ROW; n++) {
      const code = rowLabel + n;
      const isVip = VIP_SEATS.includes(code);
      row.appendChild(createSeat(
        code,
        isVip ? 'vip' : 'standard',
        ROW_PRICE[rowLabel],
        bookedSeats.has(code),
        false
      ));
    }
    map.appendChild(row);
  });

  const coupleRow = document.createElement('div');
  coupleRow.className = 'row';
  COUPLE_SEATS.forEach((code) => {
    coupleRow.appendChild(createSeat(code, 'couple', COUPLE_PRICE, bookedSeats.has(code), true));
  });
  map.appendChild(coupleRow);
}

function renderCombos() {
  const list = document.getElementById('combo-list');
  COMBOS.forEach((combo, index) => {
    const item = document.createElement('div');
    item.className = 'combo';
    item.innerHTML =
      '<img src="' + combo.image + '" alt="' + combo.name + '">' +
      '<div class="combo-info"><div class="combo-name">' + combo.name + '</div>' +
      '<div class="combo-price">$' + combo.price + '</div></div>' +
      '<div class="qty"><button type="button" data-delta="-1">-</button>' +
      '<span class="qty-value">0</span>' +
      '<button type="button" data-delta="1">+</button></div>';
    item.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = comboQty[index] + parseInt(btn.dataset.delta, 10);
        comboQty[index] = Math.max(0, next);
        item.querySelector('.qty-value').textContent = comboQty[index];
        updateSeatSummary();
      });
    });
    list.appendChild(item);
  });
}

const MAX_SEATS = 6;
const selectedSeats = new Map();
const comboQty = COMBOS.map(() => 0);

function updateSeatSummary() {
  let count = 0;
  let total = 0;
  selectedSeats.forEach((info) => {
    count += info.places;
    total += info.price;
  });
  COMBOS.forEach((combo, i) => { total += combo.price * comboQty[i]; });
  document.getElementById('selected-seats').textContent =
    selectedSeats.size ? Array.from(selectedSeats.keys()).join(', ') : '座席が未選択です';
  document.getElementById('seat-count').textContent = count + '/' + MAX_SEATS;
  document.getElementById('total').textContent = '$' + total;
  document.getElementById('confirm-btn').disabled = selectedSeats.size === 0;
}

function showMessage(text, type) {
  const message = document.getElementById('message');
  message.textContent = text;
  message.className = 'message' + (text && type ? ' ' + type : '');
}

function onSeatClick(event) {
  const seat = event.target.closest('.seat');
  if (!seat || seat.classList.contains('booked')) return;

  const code = seat.dataset.seat;

  if (selectedSeats.has(code)) {
    selectedSeats.delete(code);
    seat.classList.remove('selected');
    showMessage('');
  } else {
    const places = seat.classList.contains('couple') ? 2 : 1;
    let count = 0;
    selectedSeats.forEach((info) => { count += info.places; });
    if (count + places > MAX_SEATS) {
      showMessage('1回の予約は最大6席までです', 'error');
      return;
    }
    const price = parseInt(seat.querySelector('small').textContent.slice(1), 10);
    selectedSeats.set(code, { places, price });
    seat.classList.add('selected');
    showMessage('');
  }
  updateSeatSummary();
}

function findIsolatedSeats() {
  const found = [];
  SINGLE_ROWS.forEach((rowLabel) => {
    const taken = (n) => {
      const code = rowLabel + n;
      return bookedSeats.has(code) || selectedSeats.has(code);
    };
    for (let n = 1; n <= SEATS_PER_ROW; n++) {
      if (taken(n)) continue;
      const leftTaken = n === 1 || taken(n - 1);
      const rightTaken = n === SEATS_PER_ROW || taken(n + 1);
      const nearSelected = selectedSeats.has(rowLabel + (n - 1)) || selectedSeats.has(rowLabel + (n + 1));
      if (leftTaken && rightTaken && nearSelected) found.push({ row: rowLabel, code: rowLabel + n });
    }
  });
  return found;
}

function onConfirm() {
  if (!selectedSeats.size) return;
  const isolated = findIsolatedSeats();
  if (isolated.length) {
    showMessage(
      '予約できません: ' + isolated.map((s) => s.row + '列の ' + s.code + ' 席').join('、') +
      ' が1席だけ空いてしまいます',
      'error'
    );
    return;
  }
  let total = 0;
  selectedSeats.forEach((info) => { total += info.price; });
  const combos = [];
  COMBOS.forEach((combo, i) => {
    if (comboQty[i] > 0) {
      combos.push({ name: combo.name, qty: comboQty[i], price: combo.price });
      total += combo.price * comboQty[i];
    }
  });
  pendingInvoice = {
    show: currentShow.slice(),
    seats: Array.from(selectedSeats.keys()),
    combos,
    total,
  };
  document.getElementById('invoice-show').textContent = ['Your Name'].concat(currentShow).join(' – ');
  document.getElementById('invoice-seats').textContent = '座席: ' + pendingInvoice.seats.join(', ');
  document.getElementById('invoice-combos').textContent = 'コンボ: ' + (combos.length
    ? combos.map((c) => c.name + ' x' + c.qty).join(', ') : 'なし');
  document.getElementById('invoice-total').textContent = '合計金額: $' + total;
  document.getElementById('pay-message').textContent = '';
  document.getElementById('pay-message').className = 'message';
  document.getElementById('pay-btn').hidden = false;
  document.getElementById('invoice-cancel-btn').hidden = false;
  document.getElementById('return-btn').hidden = true;
  document.getElementById('invoice-screen').hidden = false;
}

let pendingInvoice = null;
let currentShow = [];

function resetSelection() {
  selectedSeats.clear();
  comboQty.fill(0);
  document.querySelectorAll('.qty-value').forEach((el) => { el.textContent = '0'; });
}

document.getElementById('invoice-cancel-btn').addEventListener('click', () => {
  document.getElementById('invoice-screen').hidden = true;
});

document.getElementById('pay-btn').addEventListener('click', () => {
  if (!pendingInvoice) return;
  pendingInvoice.seats.forEach((code) => bookedSeats.add(code));
  localStorage.setItem(storageKey, JSON.stringify(Array.from(bookedSeats)));
  let invoices = [];
  try {
    const saved = JSON.parse(localStorage.getItem('invoices'));
    if (Array.isArray(saved)) invoices = saved;
  } catch (e) {}
  invoices.push(pendingInvoice);
  localStorage.setItem('invoices', JSON.stringify(invoices));
  pendingInvoice = null;
  const msg = document.getElementById('pay-message');
  msg.textContent = '支払いが完了しました!';
  msg.className = 'message success';
  document.getElementById('pay-btn').hidden = true;
  document.getElementById('invoice-cancel-btn').hidden = true;
  document.getElementById('return-btn').hidden = false;
});

document.getElementById('return-btn').addEventListener('click', () => {
  resetSelection();
  document.getElementById('invoice-screen').hidden = true;
  document.getElementById('seat-screen').hidden = true;
  document.getElementById('select-screen').hidden = false;
});

renderCombos();
document.getElementById('confirm-btn').addEventListener('click', onConfirm);
document.getElementById('seat-map').addEventListener('click', onSeatClick);

document.querySelectorAll('.options').forEach((group) => {
  group.addEventListener('click', (event) => {
    const btn = event.target.closest('.option');
    if (!btn) return;
    group.querySelectorAll('.option').forEach((o) => o.classList.remove('active'));
    btn.classList.add('active');
  });
});
function getShowtime() {
  const pick = (id) => document.querySelector('#' + id + ' .option.active').textContent;
  return [pick('city-options'), pick('room-options'), pick('date-options'), pick('time-options')];
}

document.getElementById('continue-btn').addEventListener('click', () => {
  const show = getShowtime();
  currentShow = show;
  storageKey = 'bookedSeats:' + show.join(':');
  bookedSeats = loadBooked();
  selectedSeats.clear();
  comboQty.fill(0);
  document.querySelectorAll('.qty-value').forEach((el) => { el.textContent = '0'; });
  document.getElementById('seat-map').innerHTML = '';
  renderSeatMap();
  updateSeatSummary();
  showMessage('');
  document.getElementById('show-info-text').textContent = ['Your Name'].concat(show).join(' – ');
  document.getElementById('select-screen').hidden = true;
  document.getElementById('seat-screen').hidden = false;
});

document.getElementById('back-btn').addEventListener('click', () => {
  selectedSeats.clear();
  comboQty.fill(0);
  document.getElementById('seat-screen').hidden = true;
  document.getElementById('select-screen').hidden = false;
});

const TIMES = ['10:00', '13:00', '16:00', '19:00', '22:00'];
const dateOptions = document.getElementById('date-options');
const timeOptions = document.getElementById('time-options');
const continueBtn = document.getElementById('continue-btn');

function addOption(group, text) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'option';
  btn.textContent = text;
  group.appendChild(btn);
}

for (let i = 0; i < 7; i++) {
  const d = new Date();
  d.setDate(d.getDate() + i);
  addOption(dateOptions, (d.getMonth() + 1) + '月' + d.getDate() + '日(' + '日月火水木金土'[d.getDay()] + ')');
}
TIMES.forEach((t) => addOption(timeOptions, t));

dateOptions.addEventListener('click', (event) => {
  if (!event.target.closest('.option')) return;
  timeOptions.hidden = false;
});
timeOptions.addEventListener('click', (event) => {
  if (!event.target.closest('.option')) return;
  continueBtn.disabled = false;
});
