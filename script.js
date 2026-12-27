
// HOSTEL HEALTHY HUB - MAIN JAVASCRIPT

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const toast = document.getElementById("toast");

let soundEnabled = false;
let audioContext = null;
let toastTimer;

// ---------------------------
// MOBILE NAVIGATION
// ---------------------------

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";

  playSound(450, 0.07);
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// ---------------------------
// TOAST NOTIFICATIONS
// ---------------------------

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// ---------------------------
// SOUND EFFECTS
// ---------------------------

function playSound(frequency = 520, duration = 0.1) {
  if (!soundEnabled) return;

  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    audioContext ??= new AudioContextClass();

    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.08, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);

  } catch (error) {
    console.log("Sound is unavailable in this browser.");
  }
}

const soundToggle = document.getElementById("soundToggle");

soundToggle.addEventListener("click", async () => {
  soundEnabled = !soundEnabled;

  soundToggle.textContent = soundEnabled ? "🔔" : "🔇";

  if (soundEnabled) {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (AudioContextClass) {
      audioContext ??= new AudioContextClass();
      if (audioContext.state === "suspended") {
        await audioContext.resume();
      }
    }

    playSound(650, 0.15);
    showToast("Sound effects enabled!");
  } else {
    showToast("Sound effects muted.");
  }
});

// ---------------------------
// HOSTEL SELECTION
// ---------------------------

const hostelSelect = document.getElementById("hostelSelect");
const saveHostel = document.getElementById("saveHostel");

const savedHostel = localStorage.getItem("hhhHostel");

if (savedHostel) {
  hostelSelect.value = savedHostel;
}

saveHostel.addEventListener("click", () => {
  const hostel = hostelSelect.value;

  if (!hostel) {
    showToast("Please select your hostel first.");
    playSound(220, 0.12);
    return;
  }

  localStorage.setItem("hhhHostel", hostel);

  showToast(`Welcome to ${hostel}!`);
  playSound(650, 0.15);
});

// ---------------------------
// DEMO SHOPPING CART
// ---------------------------

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("hhhCart")) || [];
  } catch {
    return [];
  }
}

function addToCart(productName) {
  const cart = getCart();

  const existing = cart.find(item => item.name === productName);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      name: productName,
      quantity: 1
    });
  }

  localStorage.setItem("hhhCart", JSON.stringify(cart));

  showToast(`${productName} added to your cart!`);
  playSound(700, 0.12);
}

document.querySelectorAll(".add-cart").forEach(button => {
  button.addEventListener("click", () => {
    addToCart(button.dataset.name);

    button.textContent = "✓";

    setTimeout(() => {
      button.textContent = "+";
    }, 700);
  });
});

// ---------------------------
// BUTTON CLICK FEEDBACK
// ---------------------------

document.querySelectorAll(".btn").forEach(button => {
  button.addEventListener("click", () => {
    playSound(500, 0.07);
  });
});

// ---------------------------
// FOOTER YEAR
// ---------------------------

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

console.log("Hostel Healthy Hub loaded successfully 🌿");
