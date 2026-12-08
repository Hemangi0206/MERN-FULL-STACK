const emailList = document.getElementById("emailList");
const emailDetails = document.getElementById("emailDetails");
const statusText = document.getElementById("status");
const searchInput = document.getElementById("searchInput");

const totalEmails = document.getElementById("totalEmails");
const unreadEmails = document.getElementById("unreadEmails");
const starredEmails = document.getElementById("starredEmails");
const inboxCount = document.getElementById("inboxCount");
const emailCount = document.getElementById("emailCount");
const connectionStatus = document.getElementById("connectionStatus");

const pageTitle = document.getElementById("pageTitle");
const breadcrumb = document.getElementById("breadcrumb");

const composeModal = document.getElementById("composeModal");
const composeBtn = document.getElementById("composeBtn");
const closeCompose = document.getElementById("closeCompose");
const composeForm = document.getElementById("composeForm");

let emails = [];
let currentView = "inbox";
let currentFilter = "all";
let selectedEmail = null;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

async function loadEmails() {
  statusText.textContent = "Loading your emails...";
  emailList.innerHTML = "";
  connectionStatus.textContent = "Connecting";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!response.ok) {
      throw new Error("Unable to fetch emails");
    }

    const data = await response.json();

    emails = data.slice(0, 30).map((email) => ({
      ...email,
      starred: false,
      unread: email.id <= 10,
      archived: false,
      trashed: false,
      sent: false,
      recipient: "",
    }));

    connectionStatus.textContent = "Active";
    statusText.textContent = "";

    selectedEmail = null;
    updateDashboard();
    displayEmails();
    showEmptyState();
  } catch (error) {
    statusText.textContent =
      "Unable to load emails. Please check your connection and try again.";
    connectionStatus.textContent = "Offline";
    emailList.innerHTML = "";
    updateDashboard();
  }
}

function updateDashboard() {
  const inboxEmails = emails.filter(
    (email) => !email.archived && !email.trashed && !email.sent,
  );

  totalEmails.textContent = emails.filter((email) => !email.trashed).length;
  unreadEmails.textContent = inboxEmails.filter((email) => email.unread).length;
  starredEmails.textContent = emails.filter(
    (email) => email.starred && !email.trashed,
  ).length;
  inboxCount.textContent = inboxEmails.length;
}

function getVisibleEmails() {
  let result = emails.filter((email) => {
    if (currentView === "inbox") {
      return !email.archived && !email.trashed && !email.sent;
    }

    if (currentView === "starred") {
      return email.starred && !email.trashed;
    }

    if (currentView === "sent") {
      return email.sent;
    }

    if (currentView === "drafts") {
      return false;
    }

    if (currentView === "archive") {
      return email.archived && !email.trashed;
    }

    if (currentView === "trash") {
      return email.trashed;
    }

    return false;
  });

  if (currentFilter === "unread" && currentView === "inbox") {
    result = result.filter((email) => email.unread);
  }

  const searchValue = searchInput.value.toLowerCase().trim();

  if (searchValue) {
    result = result.filter(
      (email) =>
        email.title.toLowerCase().includes(searchValue) ||
        email.body.toLowerCase().includes(searchValue) ||
        getSender(email).toLowerCase().includes(searchValue),
    );
  }

  return result;
}

function getSender(email) {
  return email.sent ? "Hemangi" : "User " + email.userId;
}

function getInitial(email) {
  return getSender(email).charAt(0).toUpperCase();
}

function getDate(email) {
  if (email.sent) {
    return "Just now";
  }

  const date = new Date();
  date.setDate(date.getDate() - (email.id % 12));

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

function displayEmails() {
  const visibleEmails = getVisibleEmails();

  emailList.innerHTML = "";

  emailCount.textContent =
    visibleEmails.length +
    (visibleEmails.length === 1 ? " message" : " messages");

  if (visibleEmails.length === 0) {
    emailList.innerHTML = `
            <div class="no-emails">
                <i class="fa-regular fa-folder-open"></i>
                <p>No messages found here.</p>
            </div>
        `;
    return;
  }

  visibleEmails.forEach((email) => {
    const emailItem = document.createElement("div");

    emailItem.className = "email-item";

    if (email.unread) {
      emailItem.classList.add("unread");
    }

    if (selectedEmail === email.id) {
      emailItem.classList.add("selected");
    }

    emailItem.dataset.id = email.id;

    emailItem.innerHTML = `
            <div class="email-avatar">${escapeHTML(getInitial(email))}</div>

            <div class="email-info">
                <h4>${escapeHTML(getSender(email))}</h4>
                <h5>${escapeHTML(email.title)}</h5>
                <p>${escapeHTML(email.body)}</p>
            </div>

            <div class="email-meta">
                <span class="email-date">${getDate(email)}</span>

                <div class="email-actions">
                    <button class="star-btn ${email.starred ? "starred" : ""}"
                        data-action="star" title="Star email">
                        <i class="${email.starred ? "fa-solid" : "fa-regular"} fa-star"></i>
                    </button>

                    <button data-action="delete" title="Move to trash">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>
                </div>
            </div>
        `;

    emailList.appendChild(emailItem);
  });
}

function showEmptyState() {
  emailDetails.innerHTML = `
        <div class="empty-state">
            <div class="empty-icon">
                <i class="fa-regular fa-envelope-open"></i>
            </div>
            <h4>Nothing selected yet</h4>
            <p>Choose a message from your inbox to read the full conversation.</p>
        </div>
    `;
}

function showEmailDetails(email) {
  selectedEmail = email.id;
  email.unread = false;

  const sender = getSender(email);
  const senderEmail = email.sent
    ? email.recipient
    : `user${email.userId}@example.com`;

  emailDetails.innerHTML = `
        <div class="email-detail-content">

            <span class="detail-category">EMAIL MESSAGE</span>

            <h2>${escapeHTML(email.title)}</h2>

            <div class="sender-details">
                <div class="email-avatar">${escapeHTML(getInitial(email))}</div>

                <div>
                    <h4>${escapeHTML(sender)}</h4>
                    <p>${escapeHTML(senderEmail)}</p>
                </div>
            </div>

            <p class="email-body">${escapeHTML(email.body)}</p>

            <div class="detail-actions">
                <button id="detailStar">
                    <i class="${email.starred ? "fa-solid" : "fa-regular"} fa-star"></i>
                    ${email.starred ? "Unstar" : "Star"}
                </button>

                <button id="detailUnread">
                    <i class="fa-regular fa-envelope"></i>
                    Mark unread
                </button>

                <button id="detailArchive">
                    <i class="fa-solid fa-box-archive"></i>
                    Archive
                </button>

                <button id="detailDelete">
                    <i class="fa-regular fa-trash-can"></i>
                    Delete
                </button>
            </div>
        </div>
    `;

  document.getElementById("detailStar").addEventListener("click", () => {
    email.starred = !email.starred;
    refreshDashboard();
  });

  document.getElementById("detailUnread").addEventListener("click", () => {
    email.unread = true;
    selectedEmail = null;
    refreshDashboard();
    showEmptyState();
  });

  document.getElementById("detailArchive").addEventListener("click", () => {
    email.archived = true;
    email.trashed = false;
    selectedEmail = null;
    refreshDashboard();
    showEmptyState();
  });

  document.getElementById("detailDelete").addEventListener("click", () => {
    email.trashed = true;
    selectedEmail = null;
    refreshDashboard();
    showEmptyState();
  });

  updateDashboard();
  displayEmails();
}

function refreshDashboard() {
  updateDashboard();
  displayEmails();
}

emailList.addEventListener("click", function (event) {
  const item = event.target.closest(".email-item");

  if (!item) return;

  const email = emails.find((email) => email.id === Number(item.dataset.id));

  if (!email) return;

  const actionButton = event.target.closest("[data-action]");

  if (actionButton) {
    const action = actionButton.dataset.action;

    if (action === "star") {
      email.starred = !email.starred;
    }

    if (action === "delete") {
      email.trashed = true;

      if (selectedEmail === email.id) {
        selectedEmail = null;
        showEmptyState();
      }
    }

    refreshDashboard();
    return;
  }

  showEmailDetails(email);
});

document.querySelectorAll(".menu-item").forEach((button) => {
  button.addEventListener("click", function () {
    document.querySelectorAll(".menu-item").forEach((item) => {
      item.classList.remove("active");
    });

    this.classList.add("active");

    currentView = this.dataset.view;
    currentFilter = "all";
    selectedEmail = null;

    const titles = {
      inbox: "Inbox",
      starred: "Starred",
      sent: "Sent",
      drafts: "Drafts",
      archive: "Archive",
      trash: "Trash",
    };

    pageTitle.textContent = titles[currentView];
    breadcrumb.textContent = currentView.toUpperCase();

    document.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.filter === "all");
    });

    searchInput.value = "";

    statusText.textContent = "";
    showEmptyState();
    displayEmails();
  });
});

document.querySelectorAll(".filter-tab").forEach((button) => {
  button.addEventListener("click", function () {
    currentFilter = this.dataset.filter;

    document.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.classList.remove("active");
    });

    this.classList.add("active");
    displayEmails();
  });
});

searchInput.addEventListener("input", displayEmails);

document.getElementById("refreshBtn").addEventListener("click", loadEmails);

composeBtn.addEventListener("click", () => {
  composeModal.classList.add("show");
});

closeCompose.addEventListener("click", () => {
  composeModal.classList.remove("show");
});

composeModal.addEventListener("click", (event) => {
  if (event.target === composeModal) {
    composeModal.classList.remove("show");
  }
});

composeForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const recipient = document.getElementById("recipient").value;
  const subject = document.getElementById("composeSubject").value;
  const body = document.getElementById("composeBody").value;

  const newEmail = {
    id: Date.now(),
    userId: 0,
    title: subject,
    body: body,
    starred: false,
    unread: false,
    archived: false,
    trashed: false,
    sent: true,
    recipient: recipient,
  };

  emails.unshift(newEmail);

  currentView = "sent";
  currentFilter = "all";
  selectedEmail = null;

  document.querySelectorAll(".menu-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.view === "sent");
  });

  pageTitle.textContent = "Sent";
  breadcrumb.textContent = "SENT";

  composeForm.reset();
  composeModal.classList.remove("show");

  showEmptyState();
  refreshDashboard();
});

loadEmails();
