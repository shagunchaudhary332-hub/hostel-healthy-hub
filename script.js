
// HOSTEL HEALTHY HUB
// Homepage interactions

document.addEventListener("DOMContentLoaded", () => {

  // 1. MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Close mobile menu after clicking a navigation link
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });


  // 2. HOSTEL SELECTION
  const hostelSelect = document.getElementById("hostelSelect");
  const saveHostel = document.getElementById("saveHostel");
  const hostelMessage = document.getElementById("hostelMessage");

  // Restore saved hostel
  const savedHostel = localStorage.getItem("hhhHostel");

  if (savedHostel) {
    hostelSelect.value = savedHostel;
    hostelMessage.textContent = "Your selected hub: " + savedHostel;
  }

  saveHostel.addEventListener("click", () => {
    const hostel = hostelSelect.value;

    if (!hostel) {
      hostelMessage.textContent = "Please select your hostel first.";
      return;
    }

    localStorage.setItem("hhhHostel", hostel);
    hostelMessage.textContent = "Your hub is set to " + hostel + " ✓";
    showToast("Hostel hub selected successfully!");
  });


  // 3. PRODUCT SEARCH
  const productSearch = document.getElementById("productSearch");
  const searchButton = document.getElementById("searchButton");
  const searchMessage = document.getElementById("searchMessage");
  const productCards = document.querySelectorAll(".product-card");

  function searchProducts() {
    const query = productSearch.value.trim().toLowerCase();
    let visibleCount = 0;

    productCards.forEach(card => {
      const productName = card.dataset.name.toLowerCase();
      const matches = productName.includes(query);

      card.style.display = matches ? "" : "none";

      if (matches) visibleCount++;
    });

    if (!query) {
      searchMessage.textContent = "";
    } else if (visibleCount === 0) {
      searchMessage.textContent = "No matching demo products found.";
    } else {
      searchMessage.textContent =
        visibleCount + " product(s) found.";
    }
  }

  searchButton.addEventListener("click", searchProducts);

  productSearch.addEventListener("input", searchProducts);

  productSearch.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      searchProducts();
    }
  });


  // 4. DEMO SHOPPING CART
  function getCart() {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("hhhCart") || "[]"
      );

      return Array.isArray(savedCart) ? savedCart : [];
    } catch (error) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem("hhhCart", JSON.stringify(cart));
  }

  document.querySelectorAll(".add-button").forEach(button => {
    button.addEventListener("click", () => {
      const productName = button.dataset.product;
      const cart = getCart();

      const existingItem = cart.find(
        item => item.name === productName
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({
          name: productName,
          quantity: 1
        });
      }

      saveCart(cart);

      showToast(productName + " added to your demo cart!");

      button.textContent = "✓";

      setTimeout(() => {
        button.textContent = "+";
      }, 900);
    });
  });


  // 5. TOAST NOTIFICATION
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }


  // 6. SCROLL REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }


  // 7. 3D MOUSE MOVEMENT
  const heroVisual = document.getElementById("heroVisual");

  const canHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (canHover) {
    heroVisual.addEventListener("mousemove", event => {
      const rect = heroVisual.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      heroVisual.style.transform =
        `rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
    });

    heroVisual.addEventListener("mouseleave", () => {
      heroVisual.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }


  // 8. FOOTER YEAR
  document.getElementById("year").textContent =
    new Date().getFullYear();


  // 9. WELCOME MESSAGE
  console.log(
    "🌱 Welcome to Hostel Healthy Hub!"
  );

});
