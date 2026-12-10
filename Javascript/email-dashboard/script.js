const emailList = document.getElementById("emailList");
const emailDetails = document.getElementById("emailDetails");
const status = document.getElementById("status");
const searchInput = document.getElementById("searchInput");

const totalEmails = document.getElementById("totalEmails");
const unreadEmails = document.getElementById("unreadEmails");
const starredEmails = document.getElementById("starredEmails");
const inboxCount = document.getElementById("inboxCount");
const emailCount = document.getElementById("emailCount");

let emails = [];
let currentView = "inbox";
let selectedEmail = null;

async function loadEmails() {
  status.textContent = "Loading emails...";

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=30",
    );

    if (!response.ok) throw new Error("Failed");

    const data = await response.json();

    const saved = localStorage.getItem("mailBoxEmails");

    emails = saved
      ? JSON.parse(saved)
      : data.map((email) => ({
          ...email,
          starred: false,
          unread: email.id <= 10,
          archived: false,
          trashed: false,
          sent: false,
        }));

    status.textContent = "";
    updateDashboard();
    displayEmails();
  } catch {
    status.textContent = "Unable to load emails. Try again.";
  }
}

function saveEmails() {
  localStorage.setItem("mailBoxEmails", JSON.stringify(emails));
}

function updateDashboard() {
  const inbox = emails.filter((e) => !e.archived && !e.trashed && !e.sent);

  totalEmails.textContent = emails.filter((e) => !e.trashed).length;
  unreadEmails.textContent = inbox.filter((e) => e.unread).length;
  starredEmails.textContent = emails.filter(
    (e) => e.starred && !e.trashed,
  ).length;
  inboxCount.textContent = inbox.length;
}

function getSender(email) {
  return email.sent ? "Hemangi" : "User " + email.userId;
}

function displayEmails() {
  let visible = emails.filter((email) => {
    if (currentView === "inbox")
      return !email.archived && !email.trashed && !email.sent;
    if (currentView === "starred") return email.starred && !email.trashed;
    if (currentView === "sent") return email.sent && !email.trashed;
    if (currentView === "archive") return email.archived && !email.trashed;
    if (currentView === "trash") return email.trashed;
    return false;
  });

  const search = searchInput.value.toLowerCase();

  visible = visible.filter((e) =>
    (e.title + e.body + getSender(e)).toLowerCase().includes(search),
  );

  emailCount.textContent = visible.length + " messages";

  emailList.innerHTML =
    visible
      .map(
        (email) => `
        <div class="email-item ${email.unread ? "unread" : ""}"
             data-id="${email.id}">
            <div class="email-avatar">${getSender(email)[0]}</div>
            <div class="email-info">
                <h4>${getSender(email)}</h4>
                <h5>${email.title}</h5>
                <p>${email.body}</p>
            </div>
            <div class="email-actions">
                <button data-action="star">
                    ${email.starred ? "★" : "☆"}
                </button>
                <button data-action="delete">🗑</button>
            </div>
        </div>
    `,
      )
      .join("") || "<p class='no-emails'>No messages found.</p>";
}

function showEmail(email) {
  selectedEmail = email.id;
  email.unread = false;

  emailDetails.innerHTML = `
        <div class="email-detail-content">
            <h2>${email.title}</h2>
            <h4>${getSender(email)}</h4>
            <p>${email.body}</p>
            <button id="starBtn">★ Star</button>
            <button id="archiveBtn">Archive</button>
            <button id="deleteBtn">Delete</button>
        </div>
    `;

  document.getElementById("starBtn").onclick = () => {
    email.starred = !email.starred;
    refresh();
    showEmail(email);
  };

  document.getElementById("archiveBtn").onclick = () => {
    email.archived = true;
    selectedEmail = null;
    emailDetails.innerHTML = "";
    refresh();
  };

  document.getElementById("deleteBtn").onclick = () => {
    email.trashed = true;
    selectedEmail = null;
    emailDetails.innerHTML = "";
    refresh();
  };

  refresh();
}

function refresh() {
  saveEmails();
  updateDashboard();
  displayEmails();
}

emailList.addEventListener("click", (event) => {
  const item = event.target.closest(".email-item");
  if (!item) return;

  const email = emails.find((e) => e.id == item.dataset.id);
  const action = event.target.closest("[data-action]");

  if (action) {
    if (action.dataset.action === "star") email.starred = !email.starred;
    else email.trashed = true;

    refresh();
    return;
  }

  showEmail(email);
});

document.querySelectorAll(".menu-item").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".menu-item.active")?.classList.remove("active");
    button.classList.add("active");

    currentView = button.dataset.view;
    document.getElementById("pageTitle").textContent =
      button.textContent.trim();
    document.getElementById("breadcrumb").textContent =
      currentView.toUpperCase();

    selectedEmail = null;
    emailDetails.innerHTML = "";
    displayEmails();
  });
});

searchInput.addEventListener("input", displayEmails);

document.getElementById("refreshBtn").onclick = loadEmails;

document.getElementById("composeBtn").onclick = () => {
  document.getElementById("composeModal").classList.add("show");
};

document.getElementById("closeCompose").onclick = () => {
  document.getElementById("composeModal").classList.remove("show");
};

document.getElementById("composeForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const recipient = document.getElementById("recipient").value.trim();
  const title = document.getElementById("composeSubject").value.trim();
  const body = document.getElementById("composeBody").value.trim();

  if (!recipient || !title || !body) return;

  emails.unshift({
    id: Date.now(),
    userId: 0,
    title,
    body,
    recipient,
    starred: false,
    unread: false,
    archived: false,
    trashed: false,
    sent: true,
  });

  currentView = "sent";
  document.getElementById("composeForm").reset();
  document.getElementById("composeModal").classList.remove("show");

  refresh();
});

loadEmails();
