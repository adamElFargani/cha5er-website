
// Reveal sections as they enter the screen while scrolling.

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

// ORDER PAGE: calculate the cart total and show a demo confirmation.

const orderForm = document.getElementById('order-form');

if (orderForm) {
  const money = amount => '$' + amount.toFixed(2);

  function updateOrder() {
    const show = document.getElementById('show');
    const ticketQuantity = Number(document.getElementById('ticket-quantity').value) || 0;
    const ticketPrice = Number(show.selectedOptions[0].dataset.price);
    const tshirtQuantity = Number(document.getElementById('tshirt').value);
    const hoodieQuantity = Number(document.getElementById('hoodie').value);
    const beanieQuantity = Number(document.getElementById('beanie').value);

    const ticketCost = ticketQuantity * ticketPrice;
    const tshirtCost = tshirtQuantity * 35;
    const hoodieCost = hoodieQuantity * 80;
    const beanieCost = beanieQuantity * 30;

    document.getElementById('ticket-label').textContent =
      ticketQuantity + ' × Ticket — ' + show.value;
    document.getElementById('ticket-cost').textContent = money(ticketCost);
    document.getElementById('tshirt-label').textContent = 'T-shirt × ' + tshirtQuantity;
    document.getElementById('tshirt-cost').textContent = money(tshirtCost);
    document.getElementById('hoodie-label').textContent = 'Hoodie × ' + hoodieQuantity;
    document.getElementById('hoodie-cost').textContent = money(hoodieCost);
    document.getElementById('beanie-label').textContent = 'Beanie × ' + beanieQuantity;
    document.getElementById('beanie-cost').textContent = money(beanieCost);
    document.getElementById('total').textContent =
      money(ticketCost + tshirtCost + hoodieCost + beanieCost);

    document.getElementById('order-message').style.display = 'none';
  }

  // Recalculate the total whenever the customer changes an order field.
  orderForm.addEventListener('input', updateOrder);
  orderForm.addEventListener('change', updateOrder);

  // Show a demo review message; this does not process a real payment.
  orderForm.addEventListener('submit', event => {
    event.preventDefault();

    if (!orderForm.reportValidity()) {
      return;
    }

    document.getElementById('order-message').style.display = 'block';
  });

  updateOrder();
}
