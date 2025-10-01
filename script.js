// Wait until everything is loaded
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form2");
  const usernameInput = document.getElementById("username2");

  // When the form gets submitted, check the username length
  form.addEventListener("submit", (e) => {
    const username = usernameInput.value.trim(); // remove extra spaces

    // If the length is too short, stop the form and let user know
    if (username.length < 5) {
      e.preventDefault(); // prevent from submitting
      alert("Username needs to be at least 5 characters.");
      usernameInput.style.border = "2px solid red"; //color cue that requirements are not met
    } else {
      usernameInput.style.border = "2px solid green"; // Correct, requirements met
    }
  });
});
