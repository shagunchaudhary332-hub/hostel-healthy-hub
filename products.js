
/* ==========================================
   HOSTEL HEALTHY HUB
   DYNAMIC STORE SYSTEM
   Connected to Store Manager Dashboard
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const PRODUCT_KEY = "hhhProducts";
    const CART_KEY = "hhhCart";

    // ----------------------------------
    // ORIGINAL STORE PRODUCTS
    // ----------------------------------

    const defaultProducts = [
        {id:1,name:"Fresh Apples",category:"Fruits",emoji:"🍎",price:80,unit:"500g",description:"Crisp and juicy apples",stock:true},
        {id:2,name:"Bananas",category:"Fruits",emoji:"🍌",price:40,unit:"dozen",description:"Fresh everyday bananas",stock:true},
        {id:3,name:"Oranges",category:"Fruits",emoji:"🍊",price:60,unit:"1kg",description:"Juicy seasonal oranges",stock:true},
        {id:4,name:"Pomegranate",category:"Fruits",emoji:"❤️",price:100,unit:"1kg",description:"Fresh pomegranate",stock:true},
        {id:5,name:"Green Grapes",category:"Fruits",emoji:"🍇",price:90,unit:"500g",description:"Sweet green grapes",stock:true},
        {id:6,name:"Mangoes",category:"Fruits",emoji:"🥭",price:100,unit:"1kg",description:"Seasonal ripe mangoes",stock:true},
        {id:7,name:"Papaya",category:"Fruits",emoji:"🍈",price:50,unit:"1kg",description:"Fresh ripe papaya",stock:true},
        {id:8,name:"Watermelon",category:"Fruits",emoji:"🍉",price:35,unit:"1kg",description:"Refreshing watermelon",stock:true},
        {id:9,name:"Pineapple",category:"Fruits",emoji:"🍍",price:70,unit:"piece",description:"Fresh pineapple",stock:true},
        {id:10,name:"Guava",category:"Fruits",emoji:"🍐",price:50,unit:"1kg",description:"Fresh seasonal guava",stock:true},
        {id:11,name:"Strawberries",category:"Fruits",emoji:"🍓",price:120,unit:"250g",description:"Fresh strawberries",stock:true},
        {id:12,name:"Sweet Lime",category:"Fruits",emoji:"🍋",price:60,unit:"1kg",description:"Juicy sweet lime",stock:true},

        {id:13,name:"Potatoes",category:"Vegetables",emoji:"🥔",price:30,unit:"1kg",description:"Everyday cooking essential",stock:true},
        {id:14,name:"Tomatoes",category:"Vegetables",emoji:"🍅",price:40,unit:"1kg",description:"Fresh red tomatoes",stock:true},
        {id:15,name:"Carrots",category:"Vegetables",emoji:"🥕",price:45,unit:"500g",description:"Crunchy fresh carrots",stock:true},
        {id:16,name:"Spinach",category:"Vegetables",emoji:"🥬",price:25,unit:"bunch",description:"Fresh green spinach",stock:true},
        {id:17,name:"Broccoli",category:"Vegetables",emoji:"🥦",price:60,unit:"piece",description:"Fresh broccoli",stock:true},
        {id:18,name:"Cucumber",category:"Vegetables",emoji:"🥒",price:30,unit:"500g",description:"Fresh cucumbers",stock:true},

        {id:19,name:"Almonds",category:"Dry Fruits",emoji:"🥜",price:120,unit:"200g",description:"Crunchy almonds",stock:true},
        {id:20,name:"Cashews",category:"Dry Fruits",emoji:"🌰",price:150,unit:"200g",description:"Premium cashews",stock:true},
        {id:21,name:"Raisins",category:"Dry Fruits",emoji:"🍇",price:70,unit:"200g",description:"Naturally sweet raisins",stock:true},
        {id:22,name:"Walnuts",category:"Dry Fruits",emoji:"🌰",price:160,unit:"200g",description:"Walnut kernels",stock:true},
        {id:23,name:"Dates",category:"Dry Fruits",emoji:"🟤",price:90,unit:"250g",description:"Sweet dates",stock:true},

        {id:24,name:"Roasted Makhana",category:"Healthy Snacks",emoji:"🍿",price:65,unit:"100g",description:"Light roasted snack",stock:true},
        {id:25,name:"Peanut Butter",category:"Healthy Snacks",emoji:"🥜",price:140,unit:"340g",description:"Creamy peanut butter",stock:true},
        {id:26,name:"Dark Chocolate",category:"Healthy Snacks",emoji:"🍫",price:90,unit:"100g",description:"Dark chocolate treat",stock:true},
        {id:27,name:"Trail Mix",category:"Healthy Snacks",emoji:"🥣",price:110,unit:"200g",description:"Nuts and fruit mix",stock:true},
        {id:28,name:"Protein Bars",category:"Healthy Snacks",emoji:"🍫",price:50,unit:"piece",description:"Convenient snack bar",stock:true},

        {id:29,name:"Rolled Oats",category:"Groceries",emoji:"🥣",price:65,unit:"500g",description:"Breakfast oats",stock:true},
        {id:30,name:"Milk",category:"Groceries",emoji:"🥛",price:30,unit:"500ml",description:"Packaged milk",stock:true},
        {id:31,name:"Brown Rice",category:"Groceries",emoji:"🍚",price:90,unit:"1kg",description:"Everyday rice",stock:true},
        {id:32,name:"Wheat Bread",category:"Groceries",emoji:"🍞",price:45,unit:"packet",description:"Whole wheat bread",stock:true},
        {id:33,name:"Peanut Chikki",category:"Groceries",emoji:"🍯",price:35,unit:"packet",description:"Traditional peanut snack",stock:true},
        {id:34,name:"Honey",category:"Groceries",emoji:"🍯",price:120,unit:"250g",description:"Packaged honey",stock:true}
    ];

    // ----------------------------------
    // ELEMENTS
    // ----------------------------------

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

    // ----------------------------------
    // STORAGE
    // ----------------------------------

    function readStorage(key, fallback) {
        try {
            const value = localStorage.getItem(key);
            return value === null ? fallback : JSON.parse(value);
        } catch (error) {
            console.error("Storage error:", error);
            return fallback;
        }
    }

    function getManagedProducts() {
        const stored = readStorage(PRODUCT_KEY, null);

        // Dashboard has saved product data.
        if (Array.isArray(stored)) {
            return stored.map(function (item) {
                const stockQuantity = Math.max(0, Number(item.stock) || 0);

                return {
                    id: item.id,
                    name: String(item.name || ""),
                    category: String(item.category || "Other"),
                    emoji: item.emoji || getEmoji(item.category),
                    price: Number(item.price) || 0,
                    unit: item.unit || "piece",
                    description: item.description || "Fresh hostel store product",
                    stock: stockQuantity > 0,
                    stockQuantity: stockQuantity
                };
            }).filter(item => item.name);
        }

        // First visit: initialize original 34 products.
        const initial = defaultProducts.map(function (item) {
            return {
                ...item,
                stockQuantity: 10
            };
        });

        localStorage.setItem(PRODUCT_KEY, JSON.stringify(initial));
        return initial;
    }

    let products = getManagedProducts();

    function getEmoji(category) {
        const emojis = {
            "Fruits":"🍎",
            "Vegetables":"🥦",
            "Dry Fruits":"🥜",
            "Healthy Snacks":"🍿",
            "Groceries":"🛒"
        };

        return emojis[category] || "🌿";
    }

    // ----------------------------------
    // CART
    // ----------------------------------

    function getCart() {
        const cart = readStorage(CART_KEY, []);
        return Array.isArray(cart) ? cart : [];
    }

    function saveCart(cart) {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        updateCartCount();
    }

    function updateCartCount() {
        const total = getCart().reduce(function (sum, item) {
            return sum + (Number(item.quantity) || 0);
        }, 0);

        cartCount.textContent = total;
    }

    function addProductToCart(product) {
        if (!product.stock || product.stockQuantity <= 0) {
            showStoreToast("Sorry! This product is out of stock.");
            return;
        }

        const cart = getCart();

        const existing = cart.find(function (item) {
            return item.id === product.id || item.name === product.name;
        });

        if (existing) {
            existing.quantity = Number(existing.quantity) || 0;

            if (existing.quantity >= product.stockQuantity) {
                showStoreToast("Maximum available stock reached.");
                return;
            }

            existing.quantity++;
            existing.price = product.price;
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
        showStoreToast(product.name + " added to your cart!");
    }

    // ----------------------------------
    // TOAST
    // ----------------------------------

    function showStoreToast(message) {
        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(showStoreToast.timer);

        showStoreToast.timer = setTimeout(function () {
            toast.classList.remove("show");
        }, 2500);
    }

    // ----------------------------------
    // PRODUCT CARDS
    // ----------------------------------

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
        price.textContent = "₹" + product.price;

        const unit = document.createElement("small");
        unit.textContent = "/ " + product.unit;
        price.appendChild(unit);

        const button = document.createElement("button");
        button.className = "store-add-button";
        button.type = "button";

        button.textContent = product.stock ? "+ Add" : "Out of stock";
        button.disabled = !product.stock;

        button.addEventListener("click", function () {
            addProductToCart(product);
        });

        bottom.append(price, button);
        details.append(name, description, bottom);
        card.append(visual, details);

        return card;
    }

    // ----------------------------------
    // DISPLAY PRODUCTS
    // ----------------------------------

    function displayProducts() {

        let filtered = products.filter(function (product) {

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

        filtered.forEach(function (product) {
            productGrid.appendChild(createProductCard(product));
        });

        resultCount.textContent =
            filtered.length + " product" +
            (filtered.length === 1 ? "" : "s") + " found";

        emptyProducts.hidden = filtered.length !== 0;
        productGrid.hidden = filtered.length === 0;
    }

    // ----------------------------------
    // CATEGORY FILTERS
    // ----------------------------------

    categoryList.addEventListener("click", function (event) {
        const button = event.target.closest("[data-category]");

        if (!button) return;

        selectedCategory = button.dataset.category;

        categoryList.querySelectorAll(".category-button").forEach(function (item) {
            item.classList.toggle("active", item === button);
        });

        displayProducts();
    });

    // ----------------------------------
    // SEARCH
    // ----------------------------------

    searchInput.addEventListener("input", function () {
        searchTerm = searchInput.value.trim().toLowerCase();
        displayProducts();
    });

    // ----------------------------------
    // SORT
    // ----------------------------------

    sortSelect.addEventListener("change", displayProducts);

    // ----------------------------------
    // RESET SEARCH
    // ----------------------------------

    document.getElementById("resetProducts").addEventListener("click", function () {

        searchInput.value = "";
        searchTerm = "";
        selectedCategory = "All";

        categoryList.querySelectorAll(".category-button").forEach(function (button) {
            button.classList.toggle(
                "active",
                button.dataset.category === "All"
            );
        });

        sortSelect.value = "featured";
        displayProducts();
    });

    // ----------------------------------
    // MOBILE MENU
    // ----------------------------------

    const storeMenuToggle = document.getElementById("storeMenuToggle");
    const storeNav = document.getElementById("storeNav");

    storeMenuToggle.addEventListener("click", function () {
        const open = storeNav.classList.toggle("open");

        storeMenuToggle.setAttribute("aria-expanded", String(open));
        storeMenuToggle.textContent = open ? "✕" : "☰";
    });

    // ----------------------------------
    // LIVE DASHBOARD SYNC
    // ----------------------------------

    window.addEventListener("storage", function (event) {

        if (event.key === PRODUCT_KEY) {
            products = getManagedProducts();
            displayProducts();

            showStoreToast("Store inventory updated!");
        }

        if (event.key === CART_KEY) {
            updateCartCount();
        }
    });

    // ----------------------------------
    // INITIAL DISPLAY
    // ----------------------------------

    document.getElementById("storeYear").textContent =
        new Date().getFullYear();

    updateCartCount();
    displayProducts();

    console.log("Hostel Healthy Hub dynamic store loaded!");

});
