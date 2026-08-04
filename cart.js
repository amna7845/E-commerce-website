// =====================================
// Shopping Cart
// =====================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// =====================================
// Save Cart
// =====================================

function saveCart(){

    localStorage.setItem("cart",JSON.stringify(cart));

}

// =====================================
// Add To Cart
// =====================================

function addToCart(name,price,image){

    const existing = cart.find(item=>item.name===name);

    if(existing){

        existing.quantity++;

    }

    else{

        cart.push({

            name:name,

            price:price,

            image:image,

            quantity:1

        });

    }

    saveCart();

    alert(name + " added to cart!");

}

// =====================================
// Remove Product
// =====================================

function removeFromCart(index){

    cart.splice(index,1);

    saveCart();

    displayCart();

}

// =====================================
// Display Cart
// =====================================

function displayCart(){

const cartBody=document.querySelector("tbody");

const totalPrice=document.querySelector(".total span:last-child");

if(!cartBody) return;

cartBody.innerHTML="";

let total=0;

cart.forEach((item,index)=>{

const subtotal=item.price*item.quantity;

total+=subtotal;

cartBody.innerHTML+=`

<tr>

<td class="product-info-cart">

<img src="${item.image}" alt="">

<span>${item.name}</span>

</td>

<td>$${item.price}</td>

<td>

<div class="quantity-control">

<button onclick="decreaseQuantity(${index})">-</button>

<input type="number" value="${item.quantity}" readonly>

<button onclick="increaseQuantity(${index})">+</button>

</div>

</td>

<td>$${subtotal}</td>

<td>

<button class="remove-btn"

onclick="removeFromCart(${index})">

<i class="fas fa-trash"></i>

</button>

</td>

</tr>

`;

});

if(totalPrice){

totalPrice.textContent="$"+total;

}

}

// =====================================
// Increase Quantity
// =====================================

function increaseQuantity(index){

cart[index].quantity++;

saveCart();

displayCart();

}

// =====================================
// Decrease Quantity
// =====================================

function decreaseQuantity(index){

if(cart[index].quantity>1){

cart[index].quantity--;

saveCart();

displayCart();

}

}

// =====================================
// Load Cart
// =====================================

displayCart();