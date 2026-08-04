// =====================================
// Basic Login System
// =====================================

const loginForm=document.querySelector(".login-form");

if(loginForm){

loginForm.addEventListener("submit",function(e){

e.preventDefault();

const username=this.querySelector('input[type="text"]').value;

const email=this.querySelector('input[type="email"]').value;

const password=this.querySelector('input[type="password"]').value;

if(username=="" || email=="" || password==""){

alert("Please fill all fields.");

return;

}

const user={

username:username,

email:email

};

localStorage.setItem("user",JSON.stringify(user));

alert("Login Successful!");

window.location.href="index.html";

});

}

// =====================================
// Logout Function
// =====================================

function logout(){

localStorage.removeItem("user");

alert("Logged Out Successfully!");

window.location.href="login.html";

}