document.addEventListener("DOMContentLoaded", function () {

  /* =========================
     🌟 ACTIVE NAV LINK HIGHLIGHTER
  ==========================*/
  let currentUrl = window.location.href;
  let navLinks = document.querySelectorAll(".navbar a");

  navLinks.forEach(link => {
    if (link.href === currentUrl) {
      link.classList.add("active");
    }
  });




  /* =========================
     🛒 ADD TO CART
  ==========================*/
  function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existing = cart.find(item => item.name === product.name);

    if (existing) {
      existing.qty += 1;
    } else {
      product.qty = 1;
      cart.push(product);
    }
    

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    alert("Laptop added to cart 💻🛒");
  }

  let cartButtons = document.querySelectorAll(".add-to-cart");

  cartButtons.forEach(btn => {
    btn.addEventListener("click", function () {

      let product = {
        name: btn.dataset.name,
        price: parseFloat(btn.dataset.price),
        image: btn.dataset.image
      };

      addToCart(product);
    });
  });


  /* =========================
     🛒 CART COUNT (NAVBAR)
  ==========================*/
  function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let count = 0;

    cart.forEach(item => {
      count += item.qty;
    });

    let el = document.getElementById("cart-count");
    if (el) el.textContent = count;
  }

  updateCartCount();




  
/* =========================
     🧾 FORM VALIDATION, PASSWORD MATCH & GREETINGS
  ==========================*/
  let forms = document.querySelectorAll("form");

  forms.forEach(function (form) {
    form.addEventListener("submit", function (e) {

      let inputs = form.querySelectorAll("input");
      let empty = false;
      let userName = "";
      
      // Password matching variables
      let passwords = form.querySelectorAll('input[type="password"]');
      let passwordMismatch = false;

      // 1. Check for empty fields and capture name
      inputs.forEach(function (input) {
        if (input.value.trim() === "") {
          empty = true;
        }

        if (input.placeholder.toLowerCase().includes("name") || 
            input.placeholder.toLowerCase().includes("username")) {
          userName = input.value.trim();
        }
      });

      // 2. Extra: Check if passwords match (only if there are two password fields)
      if (passwords.length === 2) {
        if (passwords[0].value !== passwords[1].value) {
          passwordMismatch = true;
        }
      }

      // 3. Handle validation logic
      if (empty) {
        e.preventDefault();
        alert("Please fill all fields ⚠️");
      } 
      else if (passwordMismatch) {
        e.preventDefault(); // Stop form submission
        alert("Passwords do not match! ❌ Please try again.");
      }
      else {
        // 4. Clear cart for checkout
        if (form.getAttribute("action") === "confirmation.html") {
          localStorage.removeItem("cart");
        }

        // 5. Greetings
        let button = form.querySelector("button");
        if (button) {
          let btnText = button.textContent.toLowerCase();
          if (btnText.includes("login") || btnText.includes("sign up")) {
            let greeting = userName ? `Hello ${userName}! 👋` : "Hello! 👋";
            alert(greeting + " Welcome to LaptopMarket.");
          }
        }
      }

    });
  });


  /* =========================
     🛒 CART PAGE RENDER
  ==========================*/
  function renderCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let container = document.getElementById("cart-items");
    let total = 0;

    if (!container) return;

    container.innerHTML = "";

    if (cart.length === 0) {
      container.innerHTML = "<p>Your cart is empty 💻🛒</p>";
      let totalEl = document.getElementById("total");
      if (totalEl) totalEl.innerText = "Total: $0";
      return;
    }

    cart.forEach((item, index) => {
      total += item.price * item.qty;

      container.innerHTML += `
        <div class="cart-item">
          <img src="${item.image}">
          <div>
            <h3>${item.name}</h3>
            <p>$${item.price}</p>

            <div>
              <button onclick="decrease(${index})">-</button>
              ${item.qty}
              <button onclick="increase(${index})">+</button>
            </div>
          </div>

          <button onclick="removeItem(${index})">❌</button>
        </div>
      `;
    });

    let totalEl = document.getElementById("total");
    if (totalEl) totalEl.innerText = "Total: $" + total;
  }


  /* =========================
     🧾 CHECKOUT RENDER
  ==========================*/
  function renderCheckout() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let container = document.getElementById("checkout-items");
    let totalEl = document.getElementById("checkout-total");

    if (!container || !totalEl) return;

    let total = 0;

    container.innerHTML = "";

    if (cart.length === 0) {
      container.innerHTML = "<p>Your cart is empty 💻🛒</p>";
      totalEl.innerText = "Total: $0";
      let confirmBtn = document.getElementById("confirm-btn");
      if (confirmBtn) confirmBtn.disabled = true;
      return;
    }

    cart.forEach(item => {
      total += item.price * item.qty;

      container.innerHTML += `
        <div class="summary-item">
          <img src="${item.image}">
          <div>
            <h4>${item.name}</h4>
            <p>$${item.price} × ${item.qty}</p>
          </div>
        </div>
      `;
    });

    totalEl.innerText = "Total: $" + total;
  }


  /* Initialize Page Renders */
  renderCart();
  renderCheckout();

});



/* =========================
   🛒 CART FUNCTIONS
==========================*/

function removeItem(i) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

function increase(i) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[i].qty++;
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

function decrease(i) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart[i].qty > 1) {
    cart[i].qty--;
  } else {
    cart.splice(i, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

function clearCart() {
  localStorage.removeItem("cart");
  location.reload();
}


/* =========================
   🚀 DIRECT BUY FUNCTION
==========================*/
function buyNow(name, price, image) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    
    let product = {
        name: name,
        price: parseFloat(price),
        image: image,
        qty: 1
    };

    // Check if laptop is already in cart
    let existing = cart.find(item => item.name === product.name);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push(product);
    }

    // Save and redirect
    localStorage.setItem("cart", JSON.stringify(cart));
    window.location.href = 'checkout.html';
}