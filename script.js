let products = JSON.parse(localStorage.getItem("products")) || [];
let cart = [];

const list = document.getElementById("product-list");

function displayProducts() {
  list.innerHTML = "";
  products.forEach((p, i) => {
    list.innerHTML += `
      <div class="product">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price} د.ع</p>
        <button onclick="addToCart(${i})" class="btn-add">أضف للسلة</button>
      </div>
    `;
  });
}

function addToCart(i) {
  cart.push(products[i]);
  document.getElementById("cart-count").innerText = cart.length;
}

function toggleCart() {
  document.getElementById("cart-modal").classList.toggle("hidden");
  updateCart();
}

function updateCart() {
  const cartDiv = document.getElementById("cart-items");
  cartDiv.innerHTML = cart.map(p => `<p>${p.name} - ${p.price} د.ع</p>`).join("");
  const total = cart.reduce((sum, p) => sum + Number(p.price), 0);
  document.getElementById("total-price").innerText = total;
}

document.getElementById("order-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("✅ تم إرسال الطلب بنجاح!");
  cart = [];
  toggleCart();
});

displayProducts();
