const API_URL = "https://jsonplaceholder.typicode.com/users";

const grid = document.getElementById("grid");
const btn = document.getElementById("reloadBtn");
const spinner = document.getElementById("spinner");
const status = document.getElementById("status");
const messageBox = document.getElementById("message");

let controller;

function setStatus(text) {
  status.textContent = text;
}

function showMessage(text, type = "success") {
  messageBox.textContent = text;
  messageBox.className = `message ${type}`;
  messageBox.style.display = "block";
}

function hideMessage() {
  messageBox.style.display = "none";
}

function showSkeletons(count = 6) {
  grid.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const skel = document.createElement("div");
    skel.className = "skeleton";
    grid.appendChild(skel);
  }
}

function createCard(user) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="name">${user.name}</div>
    <div class="email">${user.email}</div>
    <div class="address">
      ${user.address.street}, ${user.address.suite}<br>
      ${user.address.city}, ${user.address.zipcode}
    </div>
  `;

  return card;
}

async function fetchUsers() {
  hideMessage();

  if (controller) {
    controller.abort();
  }

  controller = new AbortController();

  btn.disabled = true;
  spinner.style.display = "inline-block";
  setStatus("Loading...");
  showSkeletons();

  try {
    const response = await fetch(API_URL, {
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const users = await response.json();

    grid.innerHTML = "";
    users.forEach(user => {
      grid.appendChild(createCard(user));
    });

    setStatus(`Loaded ${users.length} users`);
    showMessage("✅ Data loaded successfully", "success");

  } catch (err) {
    if (err.name === "AbortError") return;

    grid.innerHTML = "";
    setStatus("Error");
    showMessage("❌ Failed to load data. Check your internet connection.", "error");
    console.error(err);

  } finally {
    btn.disabled = false;
    spinner.style.display = "none";
  }
}

btn.addEventListener("click", fetchUsers);

// Auto run on page load
fetchUsers();
