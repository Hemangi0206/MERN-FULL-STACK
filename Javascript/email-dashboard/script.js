const emailList = document.getElementById("emailList");
const emailDetails = document.getElementById("emailDetails");
const status = document.getElementById("status");
const searchInput = document.getElementById("searchInput");

let emails = [];

async function fetchEmails() {
  try {
    status.innerText = "Loading emails...";

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/comments?_limit=20",
    );

    if (!response.ok) {
      throw new Error("Failed to fetch emails");
    }

    const data = await response.json();

    emails = data;

    status.innerText = emails.length + " messages found";

    displayEmails(emails);

    emailDetails.innerHTML = `
      <div class="empty-details">
        <h2>Welcome to Inbox</h2>
        <p>Select an email to read its message.</p>
      </div>
    `;
  } catch (error) {
    status.innerText = "Unable to load emails. Please try again.";
    console.error(error);
  }
}

function displayEmails(emailData) {
  emailList.innerHTML = "";

  if (emailData.length === 0) {
    emailList.innerHTML = "<p>No emails found.</p>";
    return;
  }

  emailData.forEach(function (email) {
    const card = document.createElement("div");

    card.className = "email-card";

    const heading = document.createElement("h4");
    heading.innerText = email.name;

    const sender = document.createElement("p");
    sender.innerText = email.email;

    const viewText = document.createElement("span");
    viewText.innerText = "View Message →";

    card.appendChild(heading);
    card.appendChild(sender);
    card.appendChild(viewText);

    card.addEventListener("click", function () {
      showEmailDetails(email, card);
    });

    emailList.appendChild(card);
  });
}

function showEmailDetails(email, selectedCard) {
  document.querySelectorAll(".email-card").forEach(function (card) {
    card.classList.remove("selected");
  });

  selectedCard.classList.add("selected");

  emailDetails.innerHTML = "";

  const heading = document.createElement("h2");
  heading.innerText = email.name;

  const sender = document.createElement("p");
  sender.innerText = "From: " + email.email;

  const messageId = document.createElement("p");
  messageId.innerText = "Message ID: " + email.id;

  const postId = document.createElement("p");
  postId.innerText = "Related Post ID: " + email.postId;

  const line = document.createElement("hr");

  const message = document.createElement("p");
  message.className = "message";
  message.innerText = email.body;

  emailDetails.appendChild(heading);
  emailDetails.appendChild(sender);
  emailDetails.appendChild(messageId);
  emailDetails.appendChild(postId);
  emailDetails.appendChild(line);
  emailDetails.appendChild(message);
}

searchInput.addEventListener("input", function () {
  const searchText = searchInput.value.toLowerCase().trim();

  const filteredEmails = emails.filter(function (email) {
    return (
      email.name.toLowerCase().includes(searchText) ||
      email.email.toLowerCase().includes(searchText) ||
      email.body.toLowerCase().includes(searchText)
    );
  });

  status.innerText = filteredEmails.length + " messages found";

  displayEmails(filteredEmails);
});

fetchEmails();
