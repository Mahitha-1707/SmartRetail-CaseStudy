console.log("checkout.js loaded");

var products = [
  { id: 1, name: "Apple", price: 100 },
  { id: 2, name: "Banana", price: 40 },
  { id: 3, name: "Tomato", price: 30 },
  { id: 4, name: "Potato", price: 25 },
  { id: 5, name: "Chilli Powder", price: 150 },
  { id: 6, name: "Turmeric", price: 120 },
  { id: 7, name: "Ragi", price: 80 },
  { id: 8, name: "Jowar", price: 70 }
];

var billBox = document.getElementById("bill");

var cart = JSON.parse(localStorage.getItem("cart")) || [];

if (cart.length === 0) {
  billBox.innerText = "Your cart is empty";
} else {
  var total = 0;

  cart.forEach(item => {
    var product = products.find(p => p.id === item.id);
    total += product.price * item.qty;
  });

  billBox.innerText = "Total Amount: ₹" + total;
}
