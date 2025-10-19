let products = JSON.parse(localStorage.getItem("products")) || [];
let totalProfit = 0;

const productListAdmin = document.getElementById("product-list-admin");

function displayAdminProducts() {
  productListAdmin.innerHTML = "";
  products.forEach((p, i) => {
    productListAdmin.innerHTML += `
      <div class="product-card-admin">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price} د.ع</p>
        <button onclick="deleteProduct(${i})" class="btn-delete">حذف</button>
      </div>
    `;
  });
}

document.getElementById("add-product-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("product-name").value;
  const price = document.getElementById("product-price").value;
  const imageFile = document.getElementById("product-image").files[0];

  const reader = new FileReader();
  reader.onload = () => {
    const newProduct = { name, price, image: reader.result };
    products.push(newProduct);
    localStorage.setItem("products", JSON.stringify(products));
    displayAdminProducts();
    e.target.reset();
  };
  reader.readAsDataURL(imageFile);
});

function deleteProduct(i) {
  products.splice(i, 1);
  localStorage.setItem("products", JSON.stringify(products));
  displayAdminProducts();
}

displayAdminProducts();
