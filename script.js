class Order {
  constructor(name, quantity) {
    this.name = name;
    this.quantity = quantity;
  }
}

const orders = [];

function addOrder() {
  const nameInput = document.getElementById('foodName');
  const qtyInput = document.getElementById('quantity');
  const message = document.getElementById('message');

  const name = nameInput.value.trim();
  const qty = parseInt(qtyInput.value, 10);

  if (!name || isNaN(qty)) {
    message.textContent = 'Please enter both food name and quantity!';
    message.style.color = 'red';
    return;
  }

  const order = new Order(name, qty);
  orders.push(order);

  const tableBody = document.getElementById('ordersTable').tBodies[0];
  const row = document.createElement('tr');
  row.innerHTML = `<td>${order.name}</td><td>${order.quantity}</td>`;
  tableBody.appendChild(row);

  message.textContent = `Added ${qty} order${qty > 1 ? 's' : ''} of ${name}!`;
  message.style.color = 'green';

  nameInput.value = '';
  qtyInput.value = '';
}
