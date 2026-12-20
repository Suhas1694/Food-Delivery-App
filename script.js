const cart = [];
const count = document.getElementById("cart-count");
const title = document.getElementById("order-title");
const message = document.getElementById("order-message");
const placeOrder = document.getElementById("place-order");

function updateOrder() {
  const quantity = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const total = cart.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);
  count.textContent = quantity;
  title.textContent = quantity ? `${quantity} item${quantity === 1 ? "" : "s"} in your order` : "Ready when you are";
  message.textContent = quantity ? `Total: ₹${total}. Freshly prepared just for you.` : "Add a menu favourite to get started.";
  placeOrder.disabled = quantity === 0;
}

document.querySelectorAll(".food-card button").forEach((button) => {
  button.addEventListener("click", () => {
    const existing = cart.find((entry) => entry.name === button.dataset.item);
    if (existing) existing.quantity += 1;
    else cart.push({ name: button.dataset.item, price: Number(button.dataset.price), quantity: 1 });
    updateOrder();
  });
});

placeOrder.addEventListener("click", () => {
  if (cart.length === 0) return;
  const summary = cart.map((entry) => `${entry.quantity} × ${entry.name}`).join(", ");
  message.textContent = `Order placed: ${summary}. Thank you!`;
  placeOrder.disabled = true;
});
