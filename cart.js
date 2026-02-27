// SAME products list as products.js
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

var cartBox = document.getElementById("cartItems");
var cart = JSON.parse(localStorage.getItem("cart")) || [];

var total = 0;

if (cart.length === 0) {
  cartBox.innerHTML = "Cart is empty";
} else {
  cart.forEach(item => {
    var product = products.find(p => p.id === item.id);
    var price = product.price * item.qty;
    total += price;

    cartBox.innerHTML +=
      product.name + " × " + item.qty +
      " - ₹" + price + "<br>";
  });

  cartBox.innerHTML += "<h3>Total: ₹" + total + "</h3>";
}
