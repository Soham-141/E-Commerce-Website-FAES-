document.addEventListener("DOMContentLoaded", () => {
  const cartIcon = document.querySelector(".nav-cart");
  const cartModal = document.getElementById("cartModal");
  const closeCart = document.querySelector(".close-cart");
  const cartItemsContainer = document.getElementById("cartItems");
  const cartCount = document.querySelector(".cart-count");
  const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");

  let cart = [];

  // Open cart modal
  cartIcon.addEventListener("click", () => {
    cartModal.style.display = "block";
    updateCartDisplay();
  });

  // Close cart modal
  closeCart.addEventListener("click", () => {
    cartModal.style.display = "none";
  });

  // Close modal when clicking outside
  window.addEventListener("click", (e) => {
    if (e.target === cartModal) {
      cartModal.style.display = "none";
    }
  });

  // Add to cart functionality
  addToCartButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      const productCard = e.target.closest(".product-card");
      const name = productCard.querySelector("h3").textContent;
      const price = parseInt(
        productCard.querySelector(".price").textContent.replace(/[₹,]/g, "")
      );
      const image = productCard.querySelector("img").src;

      const existingItem = cart.find((item) => item.name === name);

      if (existingItem) {
        existingItem.quantity++;
      } else {
        cart.push({ name, price, image, quantity: 1 });
      }

      updateCartCount();
    });
  });

  // Update cart count in navbar
  function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
  }

  // Display cart items
  function updateCartDisplay() {
    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `<p class="empty-cart-message">Your cart is empty</p>`;
      return;
    }

    cart.forEach((item) => {
      const cartItem = document.createElement("div");
      cartItem.classList.add("cart-item");

      cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <h4>${item.name}</h4>
          <p>₹${item.price}</p>
          <p>Quantity: ${item.quantity}</p>
        </div>
        <button class="remove-btn">Remove</button>
      `;

      cartItem.querySelector(".remove-btn").addEventListener("click", () => {
        cart = cart.filter((cartProduct) => cartProduct.name !== item.name);
        updateCartCount();
        updateCartDisplay();
      });

      cartItemsContainer.appendChild(cartItem);
    });
  }
});
