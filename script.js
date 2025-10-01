// Wait until everything is loaded
document.addEventListener("DOMContentLoaded", () => {
  console.log("Page is ready and all elements are accessible."); // confirms script is running

  const form = document.getElementById("form1");
  const usernameInput = document.getElementById("username2");

  // When the form gets submitted, check the username length
  form.addEventListener("submit", (e) => {
    const username = usernameInput.value.trim(); // remove extra spaces
    console.log("Form submitted"); // confirms form submission attempt
    console.log("Username entered:", username); // shows what was typed

    // If the length is too short, let user know
    if (username.length < 5) {
      e.preventDefault(); // prevent from submitting

      console.log("Username too short — form blocked"); // validation failed

      alert("Username needs to be at least 5 characters.");
      usernameInput.style.border = "2px solid red"; //color cue that requirements are not met
    } else {
      console.log("Username valid — form allowed"); // validation passed
      usernameInput.style.border = "2px solid green"; // Correct, requirements met
    }
  });
});
