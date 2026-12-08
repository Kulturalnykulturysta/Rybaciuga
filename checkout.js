const checkoutForm = document.querySelector('#checkout-form');
const checkoutItems = document.querySelector('[data-checkout-items]');
const checkoutEmpty = document.querySelector('[data-checkout-empty]');
const checkoutSuccess = document.querySelector('[data-checkout-success]');
const deliveryLabel = document.querySelector('[data-delivery-label]');
const destination = document.querySelector('#checkout-destination');
const checkoutSubtotal = document.querySelector('[data-checkout-subtotal]');
const checkoutShipping = document.querySelector('[data-checkout-shipping]');
const checkoutTotal = document.querySelector('[data-checkout-total]');
const demoShippingRates = { branch: 70, courier: 120 };

function getCheckoutTotal() {
  const subtotal = totalPrice();
  const shipping = demoShippingRates[checkoutForm.elements.delivery.value];
  return { subtotal, shipping, total: subtotal + shipping };
}

function renderCheckoutDelivery() {
  const courier = checkoutForm.elements.delivery.value === 'courier';
  deliveryLabel.textContent = courier ? 'Вулиця, будинок і квартира' : 'Номер відділення';
  const { subtotal, shipping, total } = getCheckoutTotal();
  checkoutSubtotal.textContent = formatPrice(subtotal);
  checkoutShipping.textContent = formatPrice(shipping);
  checkoutTotal.textContent = formatPrice(total);
}

function renderCheckout() {
  if (!checkoutSuccess.hidden) return;

  const empty = cartItems.length === 0;
  checkoutForm.hidden = empty;
  checkoutEmpty.hidden = !empty;
  if (empty) {
    checkoutItems.replaceChildren();
    return;
  }

  checkoutItems.replaceChildren(...cartItems.map((item) => {
    const row = document.createElement('li');
    const details = document.createElement('div');
    const name = document.createElement('strong');
    const variant = document.createElement('small');
    const amount = document.createElement('span');

    name.textContent = item.name;
    variant.textContent = item.variant ? `${item.variant} · ${item.quantity} шт.` : `${item.quantity} шт.`;
    amount.textContent = formatPrice(item.quantity * item.price);
    details.append(name, variant);
    row.append(details, amount);
    return row;
  }));
  renderCheckoutDelivery();
}

checkoutForm.addEventListener('change', (event) => {
  if (event.target.name === 'delivery') {
    destination.value = '';
    renderCheckoutDelivery();
  }
});

checkoutForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (cartItems.length === 0 || !checkoutSuccess.hidden) return;

  document.querySelector('[data-confirmed-total]').textContent = `Підсумок демо-замовлення: ${formatPrice(getCheckoutTotal().total)}.`;
  checkoutForm.reset();
  checkoutForm.hidden = true;
  checkoutSuccess.hidden = false;
  checkoutSuccess.querySelector('h2').focus();
});

document.addEventListener('cart:updated', renderCheckout);
renderCheckout();
