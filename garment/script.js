

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add product to cart
function addToCart(name, price) {
  const product = { name, price, qty: 1 };
  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart");
}

// Display cart items (for cart.html)
function loadCart() {
  const cartList = document.getElementById("cart-items");
  const totalPrice = document.getElementById("total-price");

  cartList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    cartList.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.name}</td>
        <td>₹${item.price}</td>
        <td>${item.qty}</td>
        <td>
          <button onclick="removeItem(${index})">Remove</button>
        </td>
      </tr>
    `;
  });

  totalPrice.innerText = "₹" + total;
}

// Remove item
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

// BUY / CHECKOUT
function buyNow() {
  if (cart.length === 0) {
    alert("Your cart is empty!"+ "BuyNow 👈");
    return;
  }

  let total = 0;
  cart.forEach(item => total += item.price * item.qty);

  alert(
    "Order Successful!\n\n" +
    "Total Amount: ₹" + total +
    "\n\nThank you for shopping at Lucky Garment 💐"+
    "\n\nHave a nice day😍 "
  );

  cart = [];
  localStorage.removeItem("cart");
  window.location.href = "index.html";
}

function isLoggedIn(){
  return localStorage.getItem("user,password")!==null;
}

function login() {
    let username=document.getElementById("username").value;
    let password=document.getElementById("password").Value;
    if (username===""|| password===""){
      alert("Please Enter Your User Name And PassWord ❌");
      return;
    }
    //simple demo login (no backend)
    localStorage.setItem("user",username);
    alert("Login Successfull ✅");
    window.location.href="cart.html";

    
  }

