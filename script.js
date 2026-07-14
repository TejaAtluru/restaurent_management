// Dark Mode

const themeBtn =
document.getElementById("themeBtn");

themeBtn.onclick=()=>{

document.body.classList.toggle("dark");

};

// Image Slider

const slide =
document.getElementById("slide");

const images=[

"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200",

"https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=1200",

"https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200"

];

let i=0;

setInterval(()=>{

i=(i+1)%images.length;

slide.src=images[i];

},3000);

// Counters

function animate(id,target){

let count=0;

const interval=setInterval(()=>{

count+=10;

document.getElementById(id).innerText=count;

if(count>=target){
clearInterval(interval);
}

},20);

}

animate("orders",1200);
animate("customers",800);
animate("foods",5000);

// Falling Food Animation

const container =
document.getElementById("floating-food");

const foods = [
"🍕","🍔","🍟","🍩","🥤","🌮","🍰"
];

function createFood(){

const item =
document.createElement("span");

item.className = "food-item";

item.innerHTML =
foods[Math.floor(Math.random()*foods.length)];

item.style.left =
Math.random()*100 + "vw";

item.style.animationDuration =
(8 + Math.random()*6) + "s";

container.appendChild(item);

setTimeout(()=>{
item.remove();
},15000);

}

setInterval(createFood,1000);