const foods=[

{
id:1,
name:"Margherita Pizza",
price:299,
category:"pizza",
image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800"
},

{
id:2,
name:"Pepperoni Pizza",
price:399,
category:"pizza",
image:"https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800"
},

{
id:3,
name:"Cheese Burger",
price:199,
category:"burger",
image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"
},

{
id:4,
name:"Chicken Burger",
price:249,
category:"burger",
image:"https://images.unsplash.com/photo-1550547660-d9450f859349?w=800"
},

{
id:5,
name:"Chicken Biryani",
price:299,
category:"biryani",
image:"https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=800"
},

{
id:6,
name:"Mutton Biryani",
price:399,
category:"biryani",
image:"/muttonbiryani.jpg"
},

{
id:7,
name:"Chocolate Cake",
price:199,
category:"dessert",
image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800"
},

{
id:8,
name:"Ice Cream",
price:99,
category:"dessert",
image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800"
}
];

const container =
document.getElementById("foodContainer");

function displayFoods(data){

container.innerHTML="";

data.forEach(food=>{

container.innerHTML +=

`
<div class="card">

<img src="${food.image}">

<h3>${food.name}</h3>

<p>₹${food.price}</p>

<button onclick="addToCart(${food.id})">
Add To Cart
</button>

<button onclick="addToWishlist(${food.id})">
❤️ Wishlist
</button>

</div>
`;

});

}

displayFoods(foods);

document
.getElementById("search")
.addEventListener("keyup",(e)=>{

const value=
e.target.value.toLowerCase();

const result=
foods.filter(food=>

food.name.toLowerCase()
.includes(value)

);

displayFoods(result);

});

document
.getElementById("filter")
.addEventListener("change",(e)=>{

if(e.target.value==="all"){
displayFoods(foods);
return;
}

const result=
foods.filter(food=>

food.category===e.target.value

);

displayFoods(result);

});

function addToCart(id){

let cart=
JSON.parse(
localStorage.getItem("cart")
) || [];

cart.push(
foods.find(food=>food.id===id)
);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

alert("Added To Cart");

}

function addToWishlist(id){

let wish=
JSON.parse(
localStorage.getItem("wishlist")
) || [];

wish.push(
foods.find(food=>food.id===id)
);

localStorage.setItem(
"wishlist",
JSON.stringify(wish)
);

alert("Added To Wishlist");

}