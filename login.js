// Show / Hide Password
function togglePassword() {
  const password = document.getElementById("password");
  password.type = password.type === "password" ? "text" : "password";
}

// Fake login (connect backend later)
document.getElementById("loginForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Login successful (backend not connected)");
});
