// Show / Hide Password
function togglePassword() {
  const pwd = document.getElementById("password");
  pwd.type = pwd.type === "password" ? "text" : "password";
}

function toggleConfirmPassword() {
  const pwd = document.getElementById("confirmPassword");
  pwd.type = pwd.type === "password" ? "text" : "password";
}

// Dark Mode Toggle
const toggleBtn = document.getElementById("themeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Fake submit (connect backend later)
document.getElementById("signupForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Signup successful (connect backend next)");
});
