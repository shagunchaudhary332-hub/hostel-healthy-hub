
// HOSTEL HEALTHY HUB - STORE FUNCTIONALITY

const products = [
  // FRUITS
  { id: 1, name: "Fresh Apples", category: "Fruits", emoji: "🍎", price: 80, unit: "500g", description: "Crisp and juicy apples", stock: true },
  { id: 2, name: "Bananas", category: "Fruits", emoji: "🍌", price: 40, unit: "dozen", description: "Fresh everyday bananas", stock: true },
  { id: 3, name: "Oranges", category: "Fruits", emoji: "🍊", price: 60, unit: "1kg", description: "Juicy seasonal oranges", stock: true },
  { id: 4, name: "Pomegranate", category: "Fruits", emoji: "❤️", price: 100, unit: "1kg", description: "Fresh pomegranate", stock: true },
  { id: 5, name: "Green Grapes", category: "Fruits", emoji: "🍇", price: 90, unit: "500g", description: "Sweet green grapes", stock: true },
  { id: 6, name: "Mangoes", category: "Fruits", emoji: "🥭", price: 100, unit: "1kg", description: "Seasonal ripe mangoes", stock: true },
  { id: 7, name: "Papaya", category: "Fruits", emoji: "🍈", price: 50, unit: "1kg", description: "Fresh ripe papaya", stock: true },
  { id: 8, name: "Watermelon", category: "Fruits", emoji: "🍉", price: 35, unit: "1kg", description: "Refreshing watermelon", stock: true },
  { id: 9, name: "Pineapple", category: "Fruits", emoji: "🍍", price: 70, unit: "piece", description: "Fresh pineapple", stock: true },
  { id: 10, name: "Guava", category: "Fruits", emoji: "🍐", price: 50, unit: "1kg", description: "Fresh seasonal guava", stock: true },
  { id: 11, name: "Strawberries", category: "Fruits", emoji: "🍓", price: 120, unit: "250g", description: "Fresh strawberries", stock: true },
  { id: 12, name: "Sweet Lime", category: "Fruits", emoji: "🍋", price: 60, unit: "1kg", description: "Juicy sweet lime", stock: true },

  // VEGETABLES
  { id: 13, name: "Potatoes", category: "Vegetables", emoji: "🥔", price: 30, unit: "1kg", description: "Everyday cooking essential", stock: true },
  { id: 14, name: "Tomatoes", category: "Vegetables", emoji: "🍅", price: 40, unit: "1kg", description: "Fresh red tomatoes", stock: true },
  { id: 15, name: "Carrots", category: "Vegetables", emoji: "🥕", price: 45, unit: "500g", description: "Crunchy fresh carrots", stock: true },
  { id: 16, name: "Spinach", category: "Vegetables", emoji: "🥬", price: 25, unit: "bunch", description: "Fresh green spinach", stock: true },
  { id: 17, name: "Broccoli", category: "Vegetables", emoji: "🥦", price: 60, unit: "piece", description: "Fresh broccoli", stock: true },
  { id: 18, name: "Cucumber", category: "Vegetables", emoji: "🥒", price: 30, unit: "500g", description: "Fresh cucumbers", stock: true },

  // DRY FRUITS
  { id: 19, name: "Almonds", category: "Dry Fruits", emoji: "🥜", price: 120, unit: "200g", description: "Crunchy almonds", stock: true },
  { id: 20, name: "Cashews", category: "Dry Fruits", emoji: "🌰", price: 150, unit: "200g", description: "Premium cashews", stock: true },
  { id: 21, name: "Raisins", category: "Dry Fruits", emoji: "🍇", price: 70, unit: "200g", description: "Naturally sweet raisins", stock: true },
  { id: 22, name: "Walnuts", category: "Dry Fruits", emoji: "🌰", price: 160, unit: "200g", description: "Walnut kernels", stock: true },
  { id: 23, name: "Dates", category: "Dry Fruits", emoji: "🟤", price: 90, unit: "250g", description: "Sweet dates", stock: true },

  // HEALTHY SNACKS
  { id: 24, name: "Roasted Makhana", category: "Healthy Snacks", emoji: "🍿", price: 65, unit: "100g", description: "Light roasted snack", stock: true },
  { id: 25, name: "Peanut Butter", category: "Healthy Snacks", emoji: "🥜", price: 140, unit: "340g", description: "Creamy peanut butter", stock: true },
  { id: 26, name: "Dark Chocolate", category: "Healthy Snacks", emoji: "🍫", price: 90, unit: "100g", description: "Dark chocolate treat", stock: true },
  { id: 27, name: "Trail Mix", category: "Healthy Snacks", emoji: "🥣", price: 110, unit: "200g", description: "Nuts and fruit mix", stock: true },
  { id: 28, name: "Protein Bars", category: "Healthy Snacks", emoji: "🍫", price: 50, unit: "piece", description: "Convenient snack bar", stock: true },

  // GROCERIES
  { id: 29, name: "Rolled Oats", category: "Groceries", emoji: "🥣", price: 65, unit: "500g", description: "Breakfast oats", stock: true },
  { id: 30, name: "Milk", category: "Groceries", emoji: "🥛", price: 30, unit: "500ml", description: "Packaged milk", stock: true },
  { id: 31, name: "Brown Rice", category: "Groceries", emoji: "🍚", price: 90, unit: "1kg", description: "Everyday rice", stock: true },
  { id: 32, name: "Wheat Bread", category: "Groceries", emoji: "🍞", price: 45, unit: "packet", description: "Whole wheat bread", stock: true },
  { id: 33, name: "Peanut Chikki", category: "Groceries", emoji: "🍯", price: 35, unit: "packet", description: "Traditional peanut snack", stock: true },
  { id: 34, name: "Honey", category: "Groceries", emoji: "🍯", price: 120, unit: "250g", description: "Packaged honey", stock: true }
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("productSearch");
const sortSelect = document.getElementById("sortProducts");
const categoryList = document.getElementById("categoryList");
const resultCount = document.getElementById("resultCount");
const emptyProducts = document.getElementById("emptyProducts");
const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("storeToast");

let selectedCategory = "All";
let searchTerm = "";

function getCart() {
  try {
    const cart = JSON.parse(localStorage.getItem("hhhCart")) || [];
    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("hhhCart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const total = getCart().reduce(
    (sum, item) => sum + (Number(item.quantity) || 0),
    0
  );

  cartCount.textContent = total;
}

function showStoreToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showStoreToast.timer);

  showStoreToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function addProductToCart(product) {
  const cart = getCart();

  const existing = cart.find(item => item.name === product.name);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      unit: product.unit,
      quantity: 1
    });
  }

  saveCart(cart);
  showStoreToast(`${product.name} added to your cart!`);
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "store-product-card";

  const visual = document.createElement("div");
  visual.className = "store-product-visual";

  const category = document.createElement("span");
  category.className = "store-product-category";
  category.textContent = product.category;

  const emoji = document.createElement("span");
  emoji.className = "store-product-emoji";
  emoji.textContent = product.emoji;

  visual.append(category, emoji);

  const details = document.createElement("div");
  details.className = "store-product-details";

  const name = document.createElement("h3");
  name.textContent = product.name;

  const description = document.createElement("p");
  description.textContent = product.description;

  const bottom = document.createElement("div");
  bottom.className = "store-product-bottom";

  const price = document.createElement("div");
  price.className = "store-product-price";
  price.textContent = `₹${product.price}`;

  const unit = document.createElement("small");
  unit.textContent = `/ ${product.unit}`;
  price.appendChild(unit);

  const button = document.createElement("button");
  button.className = "store-add-button";
  button.type = "button";
  button.textContent = product.stock ? "+ Add" : "Out of stock";
  button.disabled = !product.stock;

  button.addEventListener("click", () => {
    addProductToCart(product);
  });

  bottom.append(price, button);
  details.append(name, description, bottom);
  card.append(visual, details);

  return card;
}

function displayProducts() {
  let filtered = products.filter(product => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  const sortMode = sortSelect.value;

  if (sortMode === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortMode === "high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortMode === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  productGrid.replaceChildren();

  filtered.forEach(product => {
    productGrid.appendChild(createProductCard(product));
  });

  resultCount.textContent =
    `${filtered.length} product${filtered.length === 1 ? "" : "s"} found`;

  emptyProducts.hidden = filtered.length !== 0;
  productGrid.hidden = filtered.length === 0;
}

// CATEGORY FILTERS

categoryList.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");

  if (!button) return;

  selectedCategory = button.dataset.category;

  categoryList.querySelectorAll(".category-button").forEach(item => {
    item.classList.toggle("active", item === button);
  });

  displayProducts();
});

// SEARCH

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.trim().toLowerCase();
  displayProducts();
});

// SORT

sortSelect.addEventListener("change", displayProducts);

// RESET SEARCH

document.getElementById("resetProducts").addEventListener("click", () => {
  searchInput.value = "";
  searchTerm = "";
  selectedCategory = "All";

  categoryList.querySelectorAll(".category-button").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === "All"
    );
  });

  sortSelect.value = "featured";
  displayProducts();
});

// MOBILE MENU

const storeMenuToggle = document.getElementById("storeMenuToggle");
const storeNav = document.getElementById("storeNav");

storeMenuToggle.addEventListener("click", () => {
  const open = storeNav.classList.toggle("open");
  storeMenuToggle.setAttribute("aria-expanded", String(open));
  storeMenuToggle.textContent = open ? "✕" : "☰";
});

// FOOTER AND FIRST DISPLAY

document.getElementById("storeYear").textContent =
  new Date().getFullYear();

updateCartCount();
displayProducts();

console.log("Hostel Healthy Hub Store is ready!");
