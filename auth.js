 // Utilisateur admin (simulation)
const user = {
  email: "admin@mogador.ma",
  password: "123456"
};

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === user.email && password === user.password) {
    localStorage.setItem("isAuth", "true");
    localStorage.setItem("userEmail", email);
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("error").innerText = "Email ou mot de passe incorrect";
  }
}

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

// Protection des pages
function checkAuth() {
  if (localStorage.getItem("isAuth") !== "true") {
    window.location.href = "login.html";
  }
}
