function signup(){
    var name=document.getElementById("name").value;
    var email=document.getElementById("email").value;
    var password=document.getElementById("password").value;
    var confirm=document.getElementById("confirm").value;
    if (name=="" || email=="" || password=="" || confirm==""){
        alert("All fields are required.");
        return;
    }
    if(password!==confirm){
        alert("Passwords do not match.");
        return;
    }
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);
    alert("Signup successful!");
    window.location.href = "login.html";
}