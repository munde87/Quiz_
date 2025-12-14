// REGISTER
async function register() {
  const data = {
    name: name.value,
    username: username.value,
    email: email.value,
    password: password.value
  };

 const res = await fetch("https://deploy-mern-app-1-api.vercel.app/api/auth/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data)
});

  const result = await res.json();
  alert(result.message);

  if (result.message === "Registered successfully") {
    window.location.href = "login.html";
  }
}

// LOGIN
async function login() {
  const data = {
    email: loginEmail.value,
    password: loginPassword.value
  };

const res = await fetch("https://deploy-mern-app-1-api.vercel.app/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data)
});


  const result = await res.json();

  if (result.token) {
    localStorage.setItem("token", result.token);
    window.location.href = "dashboard.html";
  } else {
    alert(result.message);
  }
}
