// Select all plus buttons
const plusButtons = document.querySelectorAll(".fa-plus-circle");

// Select all minus buttons
const minusButtons = document.querySelectorAll(".fa-minus-circle");

// Select all delete (trash) buttons
const deleteButtons = document.querySelectorAll(".fa-trash-alt");

// Select all heart (like) buttons
const likeButtons = document.querySelectorAll(".fa-heart");

// Select all quantity spans
const quantities = document.querySelectorAll(".quantity");

// Select all unit prices
const unitPrices = document.querySelectorAll(".unit-price");

// Select total price element
const totalPrice = document.querySelector(".total");

// Like button functionality
likeButtons.forEach(function (heart) {
  heart.addEventListener("click", function () {
    heart.classList.toggle("liked");
  });
});

// Increase quantity
plusButtons.forEach(function (plus) {
  plus.addEventListener("click", function () {
    // Get the quantity span (next to the plus button)
    let quantity = plus.nextElementSibling;

    // Increase quantity by 1
    quantity.innerText = Number(quantity.innerText) + 1;

    // Update total price
    updateTotalPrice();
  });
});

// Decrease quantity
minusButtons.forEach(function (minus) {
  minus.addEventListener("click", function () {
    // Get the quantity span (before the minus button)
    let quantity = minus.previousElementSibling;

    // Prevent quantity from going below 0
    if (Number(quantity.innerText) > 0) {
      quantity.innerText = Number(quantity.innerText) - 1;
    }

    // Update total price
    updateTotalPrice();
  });

});

function updateTotalPrice() {
  let total = 0;

  // Re-select elements every time
  let quantities = document.querySelectorAll(".quantity");
  let unitPrices = document.querySelectorAll(".unit-price");

  for (let i = 0; i < unitPrices.length; i++) {
    let price = parseInt(unitPrices[i].innerText);
    let quantity = Number(quantities[i].innerText);
    total += price * quantity;
  }

  totalPrice.innerText = total + " $";
}

// Delete product from cart
deleteButtons.forEach(function (trash) {
  trash.addEventListener("click", function () {
    // Go up to the outer product container
    let product = trash.parentElement.parentElement.parentElement;

    // Remove the product
    product.remove();

    // Update total price
    updateTotalPrice();
  });
});

// console.log(plusButtons);
// console.log(minusButtons);
// console.log(deleteButtons);
// console.log(likeButtons);
// console.log(quantities);
// console.log(unitPrices);
// console.log(totalPrice);