let cart =
JSON.parse(
localStorage.getItem("cart"))
|| [];

const box =
document.getElementById(
"cart-items"
);

let total = 0;

cart.forEach((item,index)=>{

total += item.price;

box.innerHTML += `
<div class="card">

<div class="card-body">

<h3>${item.name}</h3>

<h4>₹${item.price}</h4>

<button
onclick="removeItem(${index})">
Remove
</button>

</div>

</div>
`;

});

document.getElementById(
"total"
).innerText =
"Total : ₹" + total;

function removeItem(index){

cart.splice(index,1);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

location.reload();

}