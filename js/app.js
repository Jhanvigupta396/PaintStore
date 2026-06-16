const productBox =
document.getElementById("products");

if(productBox){

  products.forEach(product=>{

    productBox.innerHTML += `
      <div class="card">
        <img src="${product.image}">
        <div class="card-body">
          <h3>${product.name}</h3>
          <h4>₹${product.price}</h4>

          <button
          onclick="addToCart(${product.id})">
            Add To Cart
          </button>

        </div>
      </div>
    `;
  });

}

function addToCart(id){

  let cart =
  JSON.parse(
  localStorage.getItem("cart"))
  || [];

  const product =
  products.find(
  item => item.id === id
  );

  cart.push(product);

  localStorage.setItem(
  "cart",
  JSON.stringify(cart)
  );

  updateCartCount();

  alert("Added To Cart");
}

function updateCartCount(){

  let cart =
  JSON.parse(
  localStorage.getItem("cart"))
  || [];

  const count =
  document.getElementById(
  "cart-count"
  );

  if(count){
    count.innerText =
    cart.length;
  }
}

updateCartCount();