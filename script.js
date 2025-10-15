const cartIcon = document.getElementById("cartIcon");
const cartSidebar = document.getElementById("cartSidebar");
const closeCart = document.getElementById("closeCart");
const clearCart = document.getElementById("clearCart");
const cartCount = document.getElementById("cartCount");
const cartItemsContainer = document.getElementById("cartItems");

let cart = [];

// 🛒 Toggle Sidebar
cartIcon.addEventListener("click", () => {
  cartSidebar.classList.toggle("active");
});
closeCart.addEventListener("click", () => {
  cartSidebar.classList.remove("active");
});
clearCart.addEventListener("click", () => {
  cart = [];
  updateCart();
});

// Add to Cart Buttons
document.querySelectorAll(".product-card button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".product-card");
    const title = card.querySelector("h5").textContent;
    const price = card.querySelector("p").textContent;
    const img = card.querySelector("img").src;

    const existing = cart.find((item) => item.title === title);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ title, price, img, qty: 1, color: "Default", size: "M" });
    }
    updateCart();
  });
});

// 🧮 Update Cart Function
function updateCart() {
  cartItemsContainer.innerHTML = "";
  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.img}">
      <div class="cart-item-details">
        <h6>${item.title}</h6>
        <p>${item.price}</p>
        <div>
          <label>Color:</label>
          <select onchange="changeColor(${index}, this.value)">
            <option ${item.color === "Red" ? "selected" : ""}>Red</option>
            <option ${item.color === "Blue" ? "selected" : ""}>Blue</option>
            <option ${item.color === "Green" ? "selected" : ""}>Green</option>
          </select>
          <label>Size:</label>
          <select onchange="changeSize(${index}, this.value)">
            <option ${item.size === "S" ? "selected" : ""}>S</option>
            <option ${item.size === "M" ? "selected" : ""}>M</option>
            <option ${item.size === "L" ? "selected" : ""}>L</option>
          </select>
        </div>
      </div>
      <div class="qty-controls">
        <button onclick="decreaseQty(${index})">-</button>
        <span>${item.qty}</span>
        <button onclick="increaseQty(${index})">+</button>
      </div>
    `;
    cartItemsContainer.appendChild(div);
  });

  cartCount.textContent = cart.reduce((acc, item) => acc + item.qty, 0);
}

// 🔼🔽 Quantity Functions
function increaseQty(i) {
  cart[i].qty++;
  updateCart();
}
function decreaseQty(i) {
  if (cart[i].qty > 1) cart[i].qty--;
  else cart.splice(i, 1);
  updateCart();
}
function changeColor(i, value) {
  cart[i].color = value;
}
function changeSize(i, value) {
  cart[i].size = value;
}
