// =====================================
// Checkout Form Validation
// =====================================

const checkoutForm = document.getElementById("checkoutForm");

if(checkoutForm){

checkoutForm.addEventListener("submit",function(e){

e.preventDefault();

const inputs=this.querySelectorAll("input");

let valid=true;

inputs.forEach(input=>{

if(input.value.trim()==""){

valid=false;

input.style.border="2px solid red";

}

else{

input.style.border="1px solid #ccc";

}

});

if(valid){

alert("🎉 Order Placed Successfully!");

localStorage.removeItem("cart");

window.location.href="index.html";

}

});

}