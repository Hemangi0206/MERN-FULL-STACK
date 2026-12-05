const emailList = document.getElementById("emailList");
const emailDetails = document.getElementById("emailDetails");
const statusText = document.getElementById("status");
const searchInput = document.getElementById("searchInput");
const totalEmails = document.getElementById("totalEmails");
const emailCount = document.getElementById("emailCount");

let emails = [];

async function loadEmails() {
  statusText.textContent = "Loading emails...";
  emailList.innerHTML = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!response.ok) {
      throw new Error("Unable to fetch emails");
    }

    emails = await response.json();

    displayEmails(emails);

    totalEmails.textContent = emails.length;
    emailCount.textContent = emails.length + " Messages";

    statusText.textContent = "";
  } catch (error) {
    statusText.textContent = "Failed to load emails. Please try again.";
    totalEmails.textContent = "0";
    emailCount.textContent = "0 Messages";
  }
}

function displayEmails(data) {
  emailList.innerHTML = "";

  if (data.length === 0) {
    emailList.innerHTML = "<p class='no-emails'>No emails found.</p>";
    return;
  }

  data.forEach((email) => {
    const emailItem = document.createElement("div");

    emailItem.className = "email-item";

    const sender = "User " + email.userId;

    const subject = email.title;

    emailItem.innerHTML = `
            <div class="email-avatar">${sender.charAt(0)}</div>

            <div class="email-info">
                <h4>${sender}</h4>
                <h5>${subject}</h5>
                <p>${email.body}</p>
            </div>
        `;

    emailItem.addEventListener("click", () => {
      showEmailDetails(email);
    });

    emailList.appendChild(emailItem);
  });
}

function showEmailDetails(email) {
  emailDetails.innerHTML = `
        <div class="email-detail-content">
            <h2>${email.title}</h2>

            <div class="sender-details">
                <div class="email-avatar">${("User " + email.userId).charAt(0)}</div>

                <div>
                    <h4>User ${email.userId}</h4>
                    <p>user${email.userId}@example.com</p>
                </div>
            </div>

            <div class="email-body">
                <p>${email.body}</p>
            </div>
        </div>
    `;
}

searchInput.addEventListener("input", function () {
  const searchValue = searchInput.value.toLowerCase();

  const filteredEmails = emails.filter((email) => {
    return (
      email.title.toLowerCase().includes(searchValue) ||
      email.body.toLowerCase().includes(searchValue)
    );
  });

  displayEmails(filteredEmails);

  emailCount.textContent = filteredEmails.length + " Messages";
});

loadEmails();
