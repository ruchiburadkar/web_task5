const products = [
  { id: 1, name: "Shoes", price: 2000 },
  { id: 2, name: "Bag", price: 1500 },
  { id: 3, name: "Watch", price: 3000 }
];

// CART
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// DISPLAY PRODUCTS
function displayProducts(items) {
  const list = document.getElementById("productList");
  if (!list) return;

  list.innerHTML = "";

  items.forEach(p => {
    list.innerHTML += `
      <div class="product">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

// ADD TO CART
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart");
}

// DISPLAY CART
function displayCart() {
  const cartDiv = document.getElementById("cartItems");
  const totalDiv = document.getElementById("total");

  if (!cartDiv) return;

  cartDiv.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    cartDiv.innerHTML += `
      <p>${item.name} - ₹${item.price}
      <button onclick="removeItem(${index})">Remove</button></p>
    `;
  });

  totalDiv.innerText = "Total: ₹" + total;
}

// REMOVE ITEM
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// FILTER
function filterByPrice(max) {
  const filtered = products.filter(p => p.price <= max);
  displayProducts(filtered);
}

// SORT
function sortByPrice() {
  const sorted = [...products].sort((a, b) => a.price - b.price);
  displayProducts(sorted);
}

// LOAD DATA
displayProducts(products);
displayCart();