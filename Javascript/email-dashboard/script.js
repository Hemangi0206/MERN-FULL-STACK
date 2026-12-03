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
  } catch (error) {
    status.innerText = "Something went wrong!";
    console.error(error);
  }
}
function displayEmails(emailData) {
  emailList.innerHTML = "";

  if (emailData.length === 0) {
    emailList.innerHTML = "<p>No emails found.</p>";
    return;
  }
}
  emailData.forEach(function (email) {
    const card = document.createElement("div");

    card.className = "email-card";

    card.innerHTML = `
            <h4>${email.name}</h4>
            <p>${email.email}</p>
            <span>View Message →</span>
        `;

    card.addEventListener("click", function () {
      showEmailDetails(email, card);
    });

    emailList.appendChild(card);
  });
function showEmailDetails(email, selectedCard) {
  document.querySelectorAll(".email-card").forEach(function (card) {
    card.classList.remove("selected");
  });

  selectedCard.classList.add("selected");

  emailDetails.innerHTML = `
        <h2>${email.name}</h2>

        <p><strong>From:</strong> ${email.email}</p>

        <p><strong>Message ID:</strong> ${email.id}</p>

        <p><strong>Related Post ID:</strong> ${email.postId}</p>

        <hr>

        <p class="message">${email.body}</p>
    `;
}

searchInput.addEventListener("input", function () {
  const searchText = searchInput.value.toLowerCase();

  const filteredEmails = emails.filter(function (email) {
    return (
      email.name.toLowerCase().includes(searchText) ||
      email.email.toLowerCase().includes(searchText) ||
      email.body.toLowerCase().includes(searchText)
    );
  });

  displayEmails(filteredEmails);
});
fetchEmails();
