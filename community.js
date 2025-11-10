// community.js

// Get elements from the page
const summaryForm = document.getElementById("summaryForm");
const summariesList = document.getElementById("summariesList");

// Load saved summaries from localStorage when the page loads
document.addEventListener("DOMContentLoaded", loadSummaries);

// Handle form submission
summaryForm.addEventListener("submit", function (e) {
  e.preventDefault(); // stop page from refreshing

  const title = document.getElementById("bookTitle").value.trim();
  const summary = document.getElementById("bookSummary").value.trim();

  if (title === "" || summary === "") {
    alert("Please fill in both fields!");
    return;
  }

  // Create a summary object
  const summaryData = { title, summary };

  // Save to localStorage
  saveSummary(summaryData);

  // Add summary to the page
  displaySummary(summaryData);

  // Clear form fields
  summaryForm.reset();
});

// Function to save summary to localStorage
function saveSummary(summaryData) {
  let summaries = JSON.parse(localStorage.getItem("summaries")) || [];
  summaries.push(summaryData);
  localStorage.setItem("summaries", JSON.stringify(summaries));
}

// Function to load all summaries on page load
function loadSummaries() {
  let summaries = JSON.parse(localStorage.getItem("summaries")) || [];
  summariesList.innerHTML = "";
  summaries.forEach(displaySummary);
}

// Function to display one summary on the page
function displaySummary(summaryData) {
  const card = document.createElement("div");
  card.classList.add("summary-card");
  card.innerHTML = `
    <h3>${summaryData.title}</h3>
    <p>${summaryData.summary}</p>
  `;
  summariesList.appendChild(card);
}
document.getElementById("clearSummaries").addEventListener("click", () => {
  localStorage.removeItem("summaries");
  summariesList.innerHTML = "";
});