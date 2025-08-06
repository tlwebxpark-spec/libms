// public/js/auth.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("authForm");
  const errorDiv = document.getElementById("error");
  const isSignup = window.location.pathname === "/signup";
  const url = isSignup ? "/signup" : "/login";

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorDiv.textContent = "";

    const formData = new FormData(form);
    const body = {
      username: formData.get("username"),
      password: formData.get("password"),
    };

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Auth failed");
      localStorage.setItem("token", data.token);
      window.location.href = "/books/return";
    } catch (err) {
      errorDiv.textContent = err.message;
    }
  });
});
