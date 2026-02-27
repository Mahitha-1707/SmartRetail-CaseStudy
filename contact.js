function sendMessage() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var msg = document.getElementById("message").value;
  if (name == "" || email == "" || msg == "") {
    alert("All fields are required");
  } else {
    alert("Message sent successfully");
  }
}