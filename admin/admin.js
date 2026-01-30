/* ===== LOGIN LOGIC ===== */
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", e => {
        e.preventDefault();

        const user = document.getElementById("username").value;
        const pass = document.getElementById("password").value;
        const error = document.getElementById("error");

        if (user === "admin" && pass === "123456") {
            localStorage.setItem("adminAuth", "true");
            window.location.href = "dashboard.html";
        } else {
            error.textContent = "Invalid username or password";
        }
    });
}

/* ===== DASHBOARD PROTECTION ===== */
if (window.location.pathname.includes("dashboard")) {
    if (!localStorage.getItem("adminAuth")) {
        window.location.href = "login.html";
    }
}

/* ===== LOGOUT ===== */
document.querySelectorAll(".logout").forEach(btn => {
    btn.onclick = () => {
        localStorage.removeItem("adminAuth");
        window.location.href = "login.html";
    };
});

/* ===== APPOINTMENT DATA (DEMO) ===== */
const appointments = [
    { name: "Rahul Kumar", phone: "9876543210", date: "2026-02-05", service: "General", status: "pending" },
    { name: "Anita Sharma", phone: "9123456780", date: "2026-02-06", service: "Dental", status: "confirmed", payment: "paid" }
];

const list = document.getElementById("appointmentList");
if (list) {
    appointments.forEach(a => {
        list.innerHTML += `
      <tr>
        <td>${a.name}</td>
        <td>${a.phone}</td>
        <td>${a.date}</td>
        <td>${a.service}</td>
        <td><span class="status ${a.status}">${a.status}</span></td>
        <td><span class="status ${a.paid}">Paid</span>

      </tr>
    `;
    });
}
