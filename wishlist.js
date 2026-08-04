// =====================================
// Wishlist
// =====================================

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// =====================================
// Save Wishlist
// =====================================

function saveWishlist(){

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

}

// =====================================
// Add To Wishlist
// =====================================

function addToWishlist(name, price, image){

    const exists = wishlist.find(item => item.name === name);

    if(!exists){

        wishlist.push({

            name: name,
            price: price,
            image: image

        });

        saveWishlist();

        alert(name + " added to Wishlist!");

    }

    else{

        alert("Product already exists in Wishlist.");

    }

}

// =====================================
// Remove From Wishlist
// =====================================

function removeWishlist(index){

    wishlist.splice(index,1);

    saveWishlist();

    displayWishlist();

}

// =====================================
// Move To Cart
// =====================================

function moveToCart(index){

    const item = wishlist[index];

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exists = cart.find(product => product.name === item.name);

    if(exists){

        exists.quantity++;

    }

    else{

        cart.push({

            name: item.name,
            price: item.price,
            image: item.image,
            quantity:1

        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    wishlist.splice(index,1);

    saveWishlist();

    displayWishlist();

    alert(item.name + " moved to Cart!");

}

// =====================================
// Display Wishlist
// =====================================

function displayWishlist(){

const grid=document.querySelector(".wishlist-grid");

if(!grid) return;

grid.innerHTML="";

wishlist.forEach((item,index)=>{

grid.innerHTML+=`

<div class="wishlist-card">

<img src="${item.image}" alt="">

<h3>${item.name}</h3>

<p class="price">$${item.price}</p>

<div class="wishlist-buttons">

<button class="move-cart"

onclick="moveToCart(${index})">

Move to Cart

</button>

<button class="remove-wishlist"

onclick="removeWishlist(${index})">

Remove

</button>

</div>

</div>

`;

});

}

// =====================================
// Load Wishlist
// =====================================

displayWishlist();