// Product data
const products = [
  { id: 1, name: "Phone", price: 200 },
  { id: 2, name: "Laptop", price: 800 },
  { id: 3, name: "Shoes", price: 100 },
  { id: 4, name: "Watch", price: 150 }
];

// DOM references
const container = document.getElementById("products");
let cart = [];

// Display products
function displayProducts(items) {
  container.innerHTML = "";

  items.forEach(p => {
    container.innerHTML += `
      <div class="product">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

// Add to cart function
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  document.getElementById("cart-count").innerText = cart.length;
}

// Search products
document.getElementById("search").addEventListener("input", function(e) {
  const value = e.target.value.toLowerCase();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );

  displayProducts(filtered);
});

// Initial display
displayProducts(products);