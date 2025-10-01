// script.js
// Add your DOM manipulation code here

document.addEventListener('DOMContentLoaded', function () {
  // Select all product cards
  const cards = document.querySelectorAll('.card-body .card');
  const totalSpan = document.querySelector('.total');

  function updateTotal() {
    let total = 0;
    cards.forEach(card => {
      const price = parseInt(card.querySelector('.unit-price').textContent);
      const quantity = parseInt(card.querySelector('.quantity').textContent);
      total += price * quantity;
    });
    totalSpan.textContent = total + ' $';
  }

  cards.forEach(card => {
    const plusBtn = card.querySelector('.fa-plus-circle');
    const minusBtn = card.querySelector('.fa-minus-circle');
    const trashBtn = card.querySelector('.fa-trash-alt');
    const heartBtn = card.querySelector('.fa-heart');
    const quantitySpan = card.querySelector('.quantity');

    plusBtn.addEventListener('click', () => {
      quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
      updateTotal();
    });

    minusBtn.addEventListener('click', () => {
      if (parseInt(quantitySpan.textContent) > 0) {
        quantitySpan.textContent = parseInt(quantitySpan.textContent) - 1;
        updateTotal();
      }
    });

    trashBtn.addEventListener('click', () => {
      card.parentElement.remove();
      updateTotal();
    });

    heartBtn.addEventListener('click', () => {
      heartBtn.classList.toggle('liked');
      heartBtn.style.color = heartBtn.classList.contains('liked') ? 'red' : '';
    });
  });

  updateTotal();
});
