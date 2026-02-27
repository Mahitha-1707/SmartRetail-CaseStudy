var loginLink=document.getElementById('login-link');
var signupLink=document.getElementById('signup-link');
var logoutLink=document.getElementById('logout-link');
var loggedIn=localStorage.getItem("loggedIn");
if(loggedIn==="true"){
    loginLink.style.display="none";
    signupLink.style.display="none";
    logoutLink.style.display="block";
}
logoutBtn.onclick=function(){
    localStorage.removeItem("loggedIn");
    window.location.href="index.html";
}