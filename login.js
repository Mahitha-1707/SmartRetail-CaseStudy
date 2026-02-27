function login(){
    var emailInput = document.getElementById("email").value;
    var passwordInput = document.getElementById("password").value;
    var savedEmail = localStorage.getItem("email");
    var savedPassword = localStorage.getItem("password");
    if(emailInput === email && passwordInput === password){
        localStorage.setItem("loggedIn", "true");
        alert("Login successful!");
        window.location.href = "index.html";
    }else{
        alert("Invalid email or password. Please try again.");
    }
}