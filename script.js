const handelAddProduct = () => {
  const productEL = document.getElementById("Product")
  const quantityEl = document.getElementById("Quantity")
 
  const product  = productEL.value;
  const quantity  =parseInt(quantityEl.value);


  productEL.value = '';
  quantityEl.value = '';

  displayProduct(product,quantity)
  addProductToCart(product,quantity)

}

// Store data in Local storage
const storeCart = () => {
    let cart = {}
    const cartJson = localStorage.getItem("cart")
    if(cartJson){
        cart = JSON.parse(cartJson)
    }
    return cart;
}

// add item into local storage
const addProductToCart = (product,quantity) => {
    const cart = storeCart();

    if(cart[product]){
        cart[product] = cart[product] + quantity
    }else{
        cart[product] = quantity
    }
    
    const cartJson = JSON.stringify(cart)
    localStorage.setItem("cart", cartJson)
}

// display item in list

const displayProduct = (product,quantity) => {
    const li = document.createElement("li")
    li.innerText = `${product} : ${quantity}`
    const ul = document.getElementById("products-container")
    ul.appendChild(li);
}


// Display store data from Local Storage
const displayStoreProduct = () => {
    const cart = storeCart();
    for(let product in cart){
        const quantity = cart[product]
        displayProduct(product,quantity)
    }
}

displayStoreProduct();
// TO save Object/Array in the local storage

