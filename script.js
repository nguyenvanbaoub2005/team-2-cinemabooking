const SINGLE_ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
const SEATS_PER_ROW = 10;
const ROW_PRICE = { A: 5, B: 5, C: 7, D: 7, E: 7, F: 5, G: 5, H: 5, I: 5 };
const VIP_SEATS = ['C5', 'D9'];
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
    if (!VIP_SEATS.includes(code)) INITIAL_BOOKED.push(code);
  }
}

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
        INITIAL_BOOKED.includes(code),
        false
      ));
    }
    map.appendChild(row);
  });

  const coupleRow = document.createElement('div');
  coupleRow.className = 'row';
  COUPLE_SEATS.forEach((code) => {
    coupleRow.appendChild(createSeat(code, 'couple', COUPLE_PRICE, INITIAL_BOOKED.includes(code), true));
  });
  map.appendChild(coupleRow);
}

function renderCombos() {
  const list = document.getElementById('combo-list');
  COMBOS.forEach((combo) => {
    const item = document.createElement('div');
    item.className = 'combo';
    item.innerHTML =
      '<img src="' + combo.image + '" alt="' + combo.name + '">' +
      '<div class="combo-info"><div class="combo-name">' + combo.name + '</div>' +
      '<div class="combo-price">$' + combo.price + '</div></div>' +
      '<div class="qty"><button type="button">-</button><span>0</span><button type="button">+</button></div>';
    list.appendChild(item);
  });
}

renderSeatMap();
renderCombos();
