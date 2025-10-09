// Wait until everything is loaded
document.addEventListener("DOMContentLoaded", () => {
  console.log("Page is ready and all elements are accessible."); // confirms script is running

  // HTML5 form (form1) — no JS validation needed here
  const form1 = document.getElementById("form1");

  // JavaScript Validation Form (form2)
  const jsBtn = document.getElementById("jsSubmitBtn");
  const usernameInput2 = document.getElementById("username2");

  // JS validation for form2
  jsBtn.addEventListener("click", () => {
    const username = usernameInput2.value.trim();
    console.log("JS Form submitted");
    console.log("Username entered:", username);

    if (username.length < 5) {
      alert("Username needs to be at least 5 characters.");
      usernameInput2.style.border = "2px solid red";
    } else {
      alert("Username is valid!");
      usernameInput2.style.border = "2px solid green";
    }
  });
});