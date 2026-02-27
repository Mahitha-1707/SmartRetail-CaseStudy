const params = new URLSearchParams(window.location.search);
const category = params.get("category");

if (!category) {
  document.getElementById("categoryTitle").innerText =
    "Please select a category";
  throw new Error("Category missing in URL");
}

document.getElementById("categoryTitle").innerText =
  category.toUpperCase() + " SHOP";

// Product source data
var products = [
  { id: 1, name: "Apple", category: "fruits", price: 100 },
  { id: 2, name: "Banana", category: "fruits", price: 40 },
  { id: 3, name: "Tomato", category: "vegetables", price: 30 },
  { id: 4, name: "Potato", category: "vegetables", price: 25 },
  { id: 5, name: "Chilli Powder", category: "spices", price: 150 },
  { id: 6, name: "Turmeric", category: "spices", price: 120 },
  { id: 7, name: "Ragi", category: "millets", price: 80 },
  { id: 8, name: "Jowar", category: "millets", price: 70 },
  { id: 9, name: "Milk (1L)", category: "dairy", price: 55 },
  { id: 10, name: "Curd", category: "dairy", price: 45 },
  { id: 11, name: "Butter", category: "dairy", price: 60 },
  { id: 12, name: "Potato Chips", category: "snacks", price: 30 },
  { id: 13, name: "Biscuits", category: "snacks", price: 25 },
  { id: 14, name: "Namkeen", category: "snacks", price: 50 },
  { id: 15, name: "Bread", category: "bakery", price: 40 },
  { id: 16, name: "Cake Slice", category: "bakery", price: 60 },
  { id: 17, name: "Buns", category: "bakery", price: 35 },
  { id: 18, name: "Soft Drink", category: "beverages", price: 45 },
  { id: 19, name: "Fruit Juice", category: "beverages", price: 60 },
  { id: 20, name: "Mineral Water", category: "beverages", price: 20 },
  { id: 21, name: "Soap", category: "personalcare", price: 35 },
  { id: 22, name: "Shampoo", category: "personalcare", price: 120 },
  { id: 23, name: "Toothpaste", category: "personalcare", price: 85 },
  { id: 24, name: "Dish Wash Liquid", category: "household", price: 95 },
  { id: 25, name: "Floor Cleaner", category: "household", price: 130 },
  { id: 26, name: "Detergent Powder", category: "household", price: 110 }
];

const list = document.getElementById("productList");

// Render products
products.forEach(p => {
  if (p.category === category) {
    list.innerHTML += `
      <div class="card">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  }
});

// Correct cart logic (ID + qty only)
function addToCart(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const item = cart.find(p => p.id === productId);

  if (item) {
    item.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Product added to cart");
}
