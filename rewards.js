
/* =========================================
   HOSTEL HEALTHY HUB - REWARDS ENGINE
========================================= */

const QUIZ_KEY = "hhhQuizProgress";
const REWARD_KEY = "hhhRewardData";

const rewardCatalog = {
  fresh: {
    name: "Fresh Food Discount",
    discount: "₹10 OFF",
    cost: 100
  },

  essentials: {
    name: "Healthy Essentials",
    discount: "₹25 OFF",
    cost: 200
  },

  group: {
    name: "Group Shopping Bonus",
    discount: "₹50 OFF",
    cost: 350
  }
};

/* =========================================
   1. DEFAULT REWARD DATA
========================================= */

function defaultRewardData() {
  return {
    communityPoints: 0,
    groupOrders: 0,
    contributions: 0,
    coupons: [],
    activities: []
  };
}

/* =========================================
   2. READ AND SAVE REWARD DATA
========================================= */

function getRewardData() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(REWARD_KEY) || "null"
    );

    return {
      ...defaultRewardData(),
      ...(saved && typeof saved === "object" ? saved : {})
    };
  } catch (error) {
    console.error("Reward data error:", error);
    return defaultRewardData();
  }
}

function saveRewardData(data) {
  try {
    localStorage.setItem(REWARD_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Could not save reward data:", error);
    showToast("Could not save your reward data.");
    return false;
  }
}

/* =========================================
   3. READ QUIZ POINTS
========================================= */

function getQuizData() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(QUIZ_KEY) || "{}"
    );

    return {
      points: Math.max(0, Number(saved.points) || 0),
      quizzes: Math.max(0, Number(saved.quizzes) || 0),
      bestScore: Math.max(0, Number(saved.bestScore) || 0)
    };
  } catch {
    return {
      points: 0,
      quizzes: 0,
      bestScore: 0
    };
  }
}

/* =========================================
   4. TOTAL POINTS
========================================= */

function getTotalPoints() {
  const quiz = getQuizData();
  const community = getRewardData();

  return quiz.points + community.communityPoints;
}

/* =========================================
   5. LEVEL SYSTEM
========================================= */

const levels = [
  {
    name: "Seedling",
    icon: "🌱",
    minimum: 0,
    next: 100,
    description: "Every great journey starts small."
  },
  {
    name: "Sprout",
    icon: "🌿",
    minimum: 100,
    next: 250,
    description: "Your healthy habits are growing."
  },
  {
    name: "Green Champion",
    icon: "🍀",
    minimum: 250,
    next: 500,
    description: "You are making a difference."
  },
  {
    name: "Community Star",
    icon: "⭐",
    minimum: 500,
    next: 1000,
    description: "Your community contributions shine."
  },
  {
    name: "Hub Legend",
    icon: "👑",
    minimum: 1000,
    next: null,
    description: "You are a Hostel Healthy Hub legend."
  }
];

function getCurrentLevel(points) {
  let current = levels[0];

  for (const level of levels) {
    if (points >= level.minimum) {
      current = level;
    }
  }

  return current;
}

function updateLevel(points) {
  const level = getCurrentLevel(points);

  document.getElementById("levelName").textContent =
    `${level.icon} ${level.name}`;

  document.getElementById("levelDescription").textContent =
    level.description;

  const index = levels.indexOf(level);

  document.getElementById("levelNumber").textContent =
    String(index + 1).padStart(2, "0");

  const bar = document.getElementById("levelProgressBar");
  const progressText = document.getElementById("levelProgressText");
  const nextText = document.getElementById("nextLevelText");

  if (level.next === null) {
    bar.style.width = "100%";
    progressText.textContent = `${points} points · Maximum level`;
    nextText.textContent = "You have reached the highest reward level!";
    return;
  }

  const earnedInLevel = points - level.minimum;
  const requiredInLevel = level.next - level.minimum;

  const percentage = Math.min(
    100,
    (earnedInLevel / requiredInLevel) * 100
  );

  bar.style.width = percentage + "%";

  progressText.textContent =
    `${earnedInLevel} / ${requiredInLevel} points`;

  nextText.textContent =
    `${level.next - points} more points to reach the next level.`;
}

/* =========================================
   6. ACHIEVEMENT BADGES
========================================= */

function getBadges() {
  const quiz = getQuizData();
  const reward = getRewardData();
  const total = getTotalPoints();

  return {
    firstQuiz: quiz.quizzes >= 1,
    quizMaster: quiz.quizzes >= 5,
    shopper: reward.groupOrders >= 1,
    helper: reward.contributions >= 1,
    hundred: total >= 100,
    perfect: quiz.bestScore >= 100 && quiz.quizzes >= 1
  };
}

function updateBadges() {
  const badges = getBadges();

  let unlocked = 0;

  document.querySelectorAll(".badge-card").forEach(card => {
    const key = card.dataset.badge;
    const status = card.querySelector(".badge-status");

    if (!status || !(key in badges)) return;

    if (badges[key]) {
      card.classList.add("unlocked");
      status.textContent = "✓ Unlocked";
      unlocked++;
    } else {
      card.classList.remove("unlocked");
      status.textContent = "Locked";
    }
  });

  document.getElementById("badgeCount").textContent = unlocked;
}

/* =========================================
   7. DASHBOARD UPDATE
========================================= */

function updateDashboard() {
  const quiz = getQuizData();
  const reward = getRewardData();

  const total = getTotalPoints();

  document.getElementById("totalPoints").textContent = total;

  document.getElementById("quizCount").textContent =
    quiz.quizzes;

  document.getElementById("communityCount").textContent =
    reward.groupOrders + reward.contributions;

  updateLevel(total);
  updateBadges();
  updateCouponButtons();
}

/* =========================================
   8. TOAST NOTIFICATIONS
========================================= */

function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

/* =========================================
   9. GENERATE COUPON CODE
========================================= */

function generateCouponCode() {
  const random = Math.random()
    .toString(36)
    .substring(2, 8)
    .toUpperCase();

  return "HHH-" + random;
}

/* =========================================
   10. UPDATE REDEEM BUTTONS
========================================= */

function updateCouponButtons() {
  const points = getTotalPoints();
  const reward = getRewardData();

  document.querySelectorAll(".redeem-button").forEach(button => {
    const cost = Number(button.dataset.cost);
    const id = button.dataset.reward;

    const alreadyRedeemed = reward.coupons.some(
      coupon => coupon.rewardId === id && !coupon.used
    );

    if (alreadyRedeemed) {
      button.textContent = "Already owned";
      button.disabled = true;
    } else if (points < cost) {
      button.textContent = `Need ${cost - points} more`;
      button.disabled = true;
    } else {
      button.textContent = "Redeem";
      button.disabled = false;
    }
  });
}

/* =========================================
   11. REDEEM COUPON
========================================= */

function redeemCoupon(rewardId) {
  const selectedReward = rewardCatalog[rewardId];

  if (!selectedReward) {
    showToast("This reward is unavailable.");
    return;
  }

  const data = getRewardData();

  const alreadyOwned = data.coupons.some(
    coupon => coupon.rewardId === rewardId && !coupon.used
  );

  if (alreadyOwned) {
    showToast("You already have this coupon!");
    return;
  }

  const availablePoints = getTotalPoints();

  if (availablePoints < selectedReward.cost) {
    showToast("You do not have enough points yet.");
    return;
  }

  const quiz = getQuizData();

  if (quiz.points >= selectedReward.cost) {
    // Deduct from quiz points first.
    quiz.points -= selectedReward.cost;

    localStorage.setItem(QUIZ_KEY, JSON.stringify(quiz));
  } else {
    // Use all remaining quiz points, then community points.
    const remaining = selectedReward.cost - quiz.points;

    quiz.points = 0;

    data.communityPoints = Math.max(
      0,
      data.communityPoints - remaining
    );

    localStorage.setItem(QUIZ_KEY, JSON.stringify(quiz));
  }

  const coupon = {
    rewardId,
    name: selectedReward.name,
    discount: selectedReward.discount,
    code: generateCouponCode(),
    redeemedAt: new Date().toISOString(),
    used: false
  };

  data.coupons.push(coupon);

  data.activities.unshift({
    title: `Redeemed ${selectedReward.name}`,
    points: -selectedReward.cost,
    date: new Date().toISOString()
  });

  if (!saveRewardData(data)) return;

  renderCoupons();
  updateDashboard();

  showToast(`🎉 ${selectedReward.discount} coupon unlocked!`);
}

/* =========================================
   12. SHOW MY COUPONS
========================================= */

function renderCoupons() {
  const container = document.getElementById("myCouponsList");
  const data = getRewardData();

  container.replaceChildren();

  if (data.coupons.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <span>🎁</span>
        <h3>No coupons yet</h3>
        <p>Earn points and redeem your first student discount!</p>
      </div>
    `;
    return;
  }

  data.coupons.forEach(coupon => {
    const card = document.createElement("article");
    card.className = "owned-coupon";

    const details = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = `${coupon.discount} · ${coupon.name}`;

    const date = document.createElement("p");
    date.textContent =
      `Redeemed ${new Date(coupon.redeemedAt).toLocaleDateString()}`;

    details.append(title, date);

    const code = document.createElement("button");
    code.type = "button";
    code.className = "coupon-code";
    code.textContent = coupon.code;

    if (coupon.used) {
      code.textContent += " · USED";
      code.disabled = true;
    } else {
      code.title = "Click to copy coupon code";

      code.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(coupon.code);
          showToast("Coupon code copied!");
        } catch {
          showToast(`Your coupon code is ${coupon.code}`);
        }
      });
    }

    card.append(details, code);
    container.appendChild(card);
  });
}

/* =========================================
   13. REDEEM BUTTON EVENTS
========================================= */

function setupRedeemButtons() {
  document.querySelectorAll(".redeem-button").forEach(button => {
    button.addEventListener("click", () => {
      const rewardId = button.dataset.reward;
      redeemCoupon(rewardId);
    });
  });
}

/* =========================================
   14. MOBILE NAVIGATION
========================================= */

function setupNavigation() {
  const toggle = document.getElementById("menuToggle");
  const links = document.getElementById("navLinks");

  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");

    toggle.textContent = isOpen ? "✕" : "☰";
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

/* =========================================
   15. INITIALIZE REWARDS PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("footerYear").textContent =
    new Date().getFullYear();

  setupNavigation();
  setupRedeemButtons();
  renderCoupons();
  updateDashboard();

  console.log("Hostel Healthy Hub Rewards Centre ready!");
});
