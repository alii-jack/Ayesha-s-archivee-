let cart = [];

function addToCart(product, price) {
  cart.push({ product, price });
  alert(product + " added to cart!");
  console.log(cart);
}

function checkout() {
  if(cart.length === 0){
    alert("Cart is empty!");
    return;
  }
  let total = cart.reduce((sum, item) => sum + item.price, 0);
  alert("Total: Rs " + total + "\nCash on Delivery / JazzCash / EasyPaisa available");
  cart = [];
}