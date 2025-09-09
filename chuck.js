
console.clear();

const displayJoke = document.getElementById("display-joke");
const category = document.getElementById("category");
let chosenCategory = `dev`;

// Change event for category dropdown
category.addEventListener("change", () => {
  chosenCategory = category.value;
  fetchJoke(); // Fetch a new joke when category changes
});

// Generate category options dynamically
async function generateCategoryOptions() {
  let outPut = ``;

  try {
    const results = await fetch(`https://api.chucknorris.io/jokes/categories`);

    if (!results.ok) {
      throw new Error("Request failed.");
    }

    const data = await results.json();

    category.removeAttribute("disabled");

    data.forEach((cat) => {
      outPut += `<option value="${cat}">${cat}</option>`;
    });

    category.innerHTML = outPut;

    // Select default category
    category.value = chosenCategory;
  } catch (error) {
    console.error("Error fetching categories:", error);
  }
}
generateCategoryOptions();

// Fetch a joke from the selected category
async function fetchJoke() {
  const errorMessage = `"DO NOT DISTURB!" Chuck Norris is currently entertaining guests in his hotel room.`;

  try {
    const results = await fetch(
      `https://api.chucknorris.io/jokes/random?category=${chosenCategory}`
    );

    if (!results.ok) {
      displayJoke.textContent = errorMessage;
      throw new Error("Request failed.");
    }

    const data = await results.json();
    displayJoke.textContent = data.value;
    console.log(data.value);
  } catch (error) {
    displayJoke.textContent = errorMessage;
    console.error("Error fetching joke:", error);
  }
}

// Fetch initial joke
fetchJoke();

// User login logic
const user = JSON.parse(localStorage.getItem("loggedInUser"));

if (!user) {
  window.location.href = "login.html";
} else {
  document.getElementById("welcome").innerText = "Hello " + user.username;
}

// Logout logic
document.getElementById("logout").addEventListener("click", function () {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
});

// Optional: Global logout handler
// function handleLogout() {
//   alert("You have been logged out.");
//   localStorage.removeItem("loggedInUser");
//   window.location.href = "login.html";
// }
