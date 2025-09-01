let cart = [];
let total = 0;

function addToCart(product, price) {
  cart.push({ product, price });
  total += price;
  updateCart();
}

function updateCart() {
  document.getElementById("cart-count").innerText = cart.length;
  document.getElementById("cart-total").innerText = total;
  let itemsList = document.getElementById("cart-items");
  itemsList.innerHTML = "";
  cart.forEach((item, index) => {
    let li = document.createElement("li");
    li.innerHTML = `${item.product} - $${item.price} <button onclick="removeItem(${index})">x</button>`;
    itemsList.appendChild(li);
  });
}

function removeItem(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  updateCart();
}

function toggleCart() {
  document.getElementById("cart").classList.toggle("active");
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Thank you for your purchase!");
  cart = [];
  total = 0;
  updateCart();
  toggleCart();
}
