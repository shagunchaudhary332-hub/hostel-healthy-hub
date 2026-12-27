
// HOSTEL HEALTHY HUB - GROUP SHOPPING

const STORAGE_KEY = "hhhGroupShopping";

let groupData = loadGroupData();

function loadGroupData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
  } catch {
    return null;
  }
}

function saveGroupData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(groupData));
}

function makeGroupCode() {
  return "HHH" + Math.random().toString(36).slice(2, 5).toUpperCase();
}

function showGroupToast(message) {
  const toast = document.getElementById("groupToast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showGroupToast.timer);

  showGroupToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function cleanName(value) {
  return value.trim().replace(/\s+/g, " ");
}

function createGroup() {
  const creator = cleanName(
    document.getElementById("creatorName").value
  );

  const groupName = cleanName(
    document.getElementById("groupName").value
  );

  if (!creator || !groupName) {
    showGroupToast("Please enter your name and group name.");
    return;
  }

  if (groupName.length < 3 || creator.length < 2) {
    showGroupToast("Please enter names with at least 3 and 2 characters.");
    return;
  }

  groupData = {
    name: groupName,
    code: makeGroupCode(),
    members: [
      {
        name: creator,
        role: "Group creator"
      }
    ],
    items: []
  };

  saveGroupData();
  renderGroup();

  document.getElementById("joinName").value = "";
  document.getElementById("joinCode").value = "";

  showGroupToast("Your shopping group has been created!");
  document.getElementById("activeGroupName").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

function joinGroup() {
  const name = cleanName(
    document.getElementById("joinName").value
  );

  const code = document.getElementById("joinCode")
    .value.trim().toUpperCase();

  if (!name || !code) {
    showGroupToast("Enter your name and the group code.");
    return;
  }

  if (!groupData || code !== groupData.code) {
    showGroupToast(
      "Group not found on this device. Create a group first."
    );
    return;
  }

  const alreadyJoined = groupData.members.some(
    member => member.name.toLowerCase() === name.toLowerCase()
  );

  if (alreadyJoined) {
    showGroupToast("This name is already in the group.");
    return;
  }

  groupData.members.push({
    name: name,
    role: "Member"
  });

  saveGroupData();
  renderGroup();

  document.getElementById("joinName").value = "";
  document.getElementById("joinCode").value = "";

  showGroupToast("Welcome to the group, " + name + "!");
}

function addShoppingItem(event) {
  event.preventDefault();

  if (!groupData) {
    showGroupToast("Create a shopping group first.");
    return;
  }

  const name = cleanName(
    document.getElementById("itemName").value
  );

  const price = Number(
    document.getElementById("itemPrice").value
  );

  const quantity = Number(
    document.getElementById("itemQuantity").value
  );

  if (!name || !Number.isFinite(price) || !Number.isInteger(quantity) ||
      price < 1 || price > 100000 || quantity < 1 || quantity > 99) {
    showGroupToast("Please enter valid item details.");
    return;
  }

  const addedBy = groupData.members[0].name;

  groupData.items.push({
    id: Date.now() + Math.random(),
    name: name,
    price: price,
    quantity: quantity,
    addedBy: addedBy
  });

  saveGroupData();
  renderGroup();

  document.getElementById("addItemForm").reset();
  document.getElementById("itemQuantity").value = 1;

  showGroupToast(name + " added to the shared list!");
}

function removeShoppingItem(id) {
  if (!groupData) return;

  groupData.items = groupData.items.filter(
    item => String(item.id) !== String(id)
  );

  saveGroupData();
  renderGroup();
  showGroupToast("Item removed from the list.");
}

function renderMembers() {
  const memberList = document.getElementById("memberList");
  memberList.replaceChildren();

  if (!groupData || groupData.members.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-message";
    empty.textContent = "Your group members will appear here.";
    memberList.appendChild(empty);
    return;
  }

  groupData.members.forEach(member => {
    const row = document.createElement("div");
    row.className = "member-row";

    const avatar = document.createElement("span");
    avatar.className = "member-avatar";
    avatar.textContent = member.name.charAt(0).toUpperCase();

    const info = document.createElement("div");
    info.className = "member-info";

    const name = document.createElement("strong");
    name.textContent = member.name;

    const role = document.createElement("small");
    role.textContent = member.role;

    info.append(name, role);
    row.append(avatar, info);
    memberList.appendChild(row);
  });
}

function renderItems() {
  const shoppingList = document.getElementById("shoppingList");
  shoppingList.replaceChildren();

  if (!groupData || groupData.items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-message";

    const emoji = document.createElement("span");
    emoji.textContent = "🧺";

    const message = document.createElement("p");
    message.textContent = "Your shared list is waiting for its first item!";

    empty.append(emoji, message);
    shoppingList.appendChild(empty);
    return;
  }

  groupData.items.forEach(item => {
    const row = document.createElement("div");
    row.className = "shopping-row";

    const info = document.createElement("div");
    info.className = "shopping-item-info";

    const name = document.createElement("strong");
    name.textContent = item.name;

    const addedBy = document.createElement("small");
    addedBy.textContent =
      `Added by ${item.addedBy} · Qty: ${item.quantity}`;

    info.append(name, addedBy);

    const actions = document.createElement("div");
    actions.className = "shopping-item-actions";

    const price = document.createElement("strong");
    price.textContent =
      "₹" + (item.price * item.quantity).toLocaleString("en-IN");

    const remove = document.createElement("button");
    remove.className = "remove-item";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Remove " + item.name);

    remove.addEventListener("click", () => {
      removeShoppingItem(item.id);
    });

    actions.append(price, remove);
    row.append(info, actions);
    shoppingList.appendChild(row);
  });
}

function renderGroup() {
  const groupName = document.getElementById("activeGroupName");
  const groupMessage = document.getElementById("activeGroupMessage");
  const groupCode = document.getElementById("displayGroupCode");

  if (!groupData) {
    groupName.textContent = "Your shopping group";
    groupMessage.textContent =
      "Create a group to start planning together.";
    groupCode.textContent = "------";
  } else {
    groupName.textContent = groupData.name;
    groupMessage.textContent =
      "Your friends can use this code to join on this demo device.";
    groupCode.textContent = groupData.code;
  }

  const members = groupData ? groupData.members : [];
  const items = groupData ? groupData.items : [];

  const memberTotal = members.length;
  const itemTotal = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  document.getElementById("memberStat").textContent = memberTotal;
  document.getElementById("itemStat").textContent = itemTotal;
  document.getElementById("totalStat").textContent =
    "₹" + total.toLocaleString("en-IN");

  document.getElementById("memberCount").textContent =
    memberTotal + (memberTotal === 1 ? " member" : " members");

  document.getElementById("listCount").textContent =
    itemTotal + (itemTotal === 1 ? " item" : " items");

  document.getElementById("groupTotal").textContent =
    "₹" + total.toLocaleString("en-IN");

  renderMembers();
  renderItems();
}

document.getElementById("createGroupBtn")
  .addEventListener("click", createGroup);

document.getElementById("joinGroupBtn")
  .addEventListener("click", joinGroup);

document.getElementById("addItemForm")
  .addEventListener("submit", addShoppingItem);

document.getElementById("copyGroupCode")
  .addEventListener("click", async () => {
    if (!groupData) {
      showGroupToast("Create a group first.");
      return;
    }

    try {
      await navigator.clipboard.writeText(groupData.code);
      showGroupToast("Group code copied!");
    } catch {
      showGroupToast("Copy is unavailable. Please note the code manually.");
    }
  });

document.getElementById("clearGroupBtn")
  .addEventListener("click", () => {
    if (!groupData) {
      showGroupToast("There is no group to clear.");
      return;
    }

    const confirmed = confirm(
      "Clear this demo group and its shopping list?"
    );

    if (!confirmed) return;

    groupData = null;
    localStorage.removeItem(STORAGE_KEY);
    renderGroup();
    showGroupToast("Demo group cleared.");
  });

// MOBILE NAVIGATION

const menuButton = document.getElementById("groupMenuToggle");
const groupNav = document.getElementById("groupNav");

menuButton.addEventListener("click", () => {
  const isOpen = groupNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});

// FOOTER YEAR AND INITIAL DISPLAY

document.getElementById("groupYear").textContent =
  new Date().getFullYear();

renderGroup();

console.log("Hostel Healthy Hub Group Shopping is ready!");
