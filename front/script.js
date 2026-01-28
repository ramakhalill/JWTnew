let accessToken = "";
let refreshToken = "";

const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
    loginBtn.onclick = handleLogin;
}

// ---------- LOGIN ----------
async function handleLogin() {
    const email = document.getElementById("emailInput").value;
    const password = document.getElementById("passwordInput").value;

    const response = await fetch(
        `http://127.0.0.1:8000/login?email=${email}&password=${password}`,
        { method: "POST" }
    );

    const data = await response.json();

    if (!response.ok) {
        document.getElementById("output").textContent =
            data.detail || "Login failed";
        return;
    }

    localStorage.setItem("accessToken", data.access_token);
    localStorage.setItem("refreshToken", data.refresh_token);

    window.location.href = "user.html";
}

// ---------- LOAD USER ----------
async function loadUser() {
    accessToken = localStorage.getItem("accessToken");
    refreshToken = localStorage.getItem("refreshToken");

    if (!accessToken || !refreshToken) {
        window.location.href = "index.html";
        return;
    }

    const response = await fetch(
        "http://127.0.0.1:8000/user",
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                access_token: accessToken,
                refresh_token: refreshToken
            })
        }
    );

    const data = await response.json();

    // 🔁 لو السيرفر عمل refresh
    if (data.access_token) {
        localStorage.setItem("accessToken", data.access_token);
    }

    document.getElementById("userInfo").textContent =
        `Welcome ${data.name} (${data.email})`;
}

// شغّليها بس بصفحة user.html
if (window.location.pathname.includes("user.html")) {
    loadUser();
}
