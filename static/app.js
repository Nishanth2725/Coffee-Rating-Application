// Calls your Flask API and returns { ok, status, data }. It never throws, so one place handles every error.
async function api(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 0, data: { error: "Unable to connect to the server. Please try again." } };
  }
}

// Picks a readable message from an error reply such as {"error": "..."} or {"errors": {"name": "..."}}.
function errorText(data) {
  if (data && typeof data.error === "string") return data.error;
  if (data && data.errors && typeof data.errors === "object") return Object.values(data.errors).join(" ");
  return "Something went wrong. Please try again.";
}

const COFFEE_META = {
  "Filter Kaapi": {
    description: "South Indian coffee with chicory, brewed in a steel filter and mixed with hot milk.",
    icon: "/static/icons/filter-kaapi.svg"
  },
  "Espresso": {
    description: "A small, strong shot made by pushing hot water through finely ground coffee.",
    icon: "/static/icons/espresso.svg"
  },
  "Cappuccino": {
    description: "Espresso with steamed milk and a thick layer of milk foam.",
    icon: "/static/icons/cappuccino.svg"
  },
  "Cold Brew": {
    description: "Coffee steeped in cold water for many hours: smooth and less bitter.",
    icon: "/static/icons/cold-brew.svg"
  },
  "Cafe Mocha": {
    description: "Espresso, chocolate and steamed milk.",
    icon: "/static/icons/cafe-mocha.svg"
  },
  "Iced Latte": {
    description: "Espresso and cold milk over ice.",
    icon: "/static/icons/iced-latte.svg"
  }
};

const list = document.getElementById("items");
const leaderboard = document.getElementById("leaderboard");
const message = document.getElementById("message");
const totalVotesEl = document.getElementById("total-votes");
let items = [];

function showMessage(text, type = "", withRetry = false) {
  message.replaceChildren();
  if (!text) {
    message.className = "message";
    return;
  }
  const span = document.createElement("span");
  span.textContent = text;
  message.appendChild(span);

  if (withRetry) {
    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "retry-btn";
    retryBtn.textContent = "Retry";
    retryBtn.addEventListener("click", () => loadItems());
    message.appendChild(retryBtn);
  }
  message.className = type ? `message ${type}` : "message";
}

function render() {
  const sorted = [...items].sort((a, b) => b.votes - a.votes || a.name.localeCompare(b.name));
  const totalVotes = sorted.reduce((sum, item) => sum + item.votes, 0);
  totalVotesEl.textContent = `${totalVotes} total ${totalVotes === 1 ? "vote" : "votes"}`;

  list.replaceChildren();
  leaderboard.replaceChildren();

  sorted.forEach((item, index) => {
    const isLeader = index === 0 && item.votes > 0;
    const meta = COFFEE_META[item.name] || {
      description: "Freshly brewed specialty coffee.",
      icon: "/static/icons/espresso.svg"
    };

    // Leaderboard entry
    const lbItem = document.createElement("li");
    lbItem.className = isLeader ? "leaderboard-item leader" : "leaderboard-item";

    const rank = document.createElement("span");
    rank.className = "leaderboard-rank";
    rank.textContent = `#${index + 1}`;

    const lbName = document.createElement("span");
    lbName.className = "leaderboard-name";
    lbName.textContent = item.name;

    const lbVotes = document.createElement("span");
    lbVotes.className = "leaderboard-votes";
    lbVotes.textContent = `${item.votes}`;

    lbItem.append(rank, lbName, lbVotes);
    leaderboard.appendChild(lbItem);

    // Coffee card
    const card = document.createElement("li");
    card.className = isLeader ? "coffee-card leader" : "coffee-card";

    if (isLeader) {
      const badge = document.createElement("span");
      badge.className = "leader-badge";
      badge.textContent = "Leader";
      card.appendChild(badge);
    }

    const cardTop = document.createElement("div");
    cardTop.className = "card-top";

    const img = document.createElement("img");
    img.className = "coffee-icon";
    img.src = meta.icon;
    img.alt = `${item.name} icon`;

    const textWrap = document.createElement("div");
    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = item.name;

    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = meta.description;

    textWrap.append(title, desc);
    cardTop.append(img, textWrap);

    const cardFooter = document.createElement("div");
    cardFooter.className = "card-footer";

    const voteCount = document.createElement("div");
    voteCount.className = "vote-count";

    const voteNum = document.createElement("span");
    voteNum.className = "vote-number";
    voteNum.textContent = `${item.votes}`;

    const voteLabel = document.createElement("span");
    voteLabel.className = "vote-label";
    voteLabel.textContent = item.votes === 1 ? "vote" : "votes";

    voteCount.append(voteNum, voteLabel);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "vote-btn";
    btn.textContent = "Vote";
    btn.addEventListener("click", () => vote(item.id, btn));

    cardFooter.append(voteCount, btn);
    card.append(cardTop, cardFooter);
    list.appendChild(card);
  });
}

async function loadItems() {
  showMessage("Loading coffee varieties...", "loading");
  const result = await api("GET", "/items");
  if (!result.ok || !Array.isArray(result.data)) {
    showMessage(errorText(result.data), "error", true);
    return;
  }
  items = result.data;
  showMessage("");
  render();
}

async function vote(id, buttonEl) {
  if (buttonEl) buttonEl.disabled = true;
  const result = await api("POST", `/items/${id}/vote`);
  if (buttonEl) buttonEl.disabled = false;

  if (!result.ok || !result.data || typeof result.data.votes !== "number") {
    showMessage(errorText(result.data), "error");
    return;
  }

  const updated = result.data;
  items = items.map((item) => (item.id === updated.id ? updated : item));
  showMessage(`Vote recorded for ${updated.name}!`, "success");
  render();
}

loadItems();
