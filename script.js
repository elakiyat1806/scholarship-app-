

// Current student information (demo only)
let studentName = "Student";
let applicationStatus = "Pending";

// Navigate between screens
function showScreen(screenId) {
    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
    window.scrollTo(0, 0);
}

// Student Registration
document.getElementById("registerForm").addEventListener("submit", function(event) {
    event.preventDefault();

    studentName = document.getElementById("studentName").value;

    alert("Registration successful! Please login.");

    this.reset();
    showScreen("login");
});

// Student Login (demo only)
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    if (email && password) {
        document.getElementById("dashboardName").textContent = studentName;

        alert("Login successful!");

        this.reset();
        showScreen("dashboard");
    }
});

// Document submission (demo only)
document.getElementById("documentForm").addEventListener("submit", function(event) {
    event.preventDefault();

    applicationStatus = "Pending";

    updateStatusDisplay();

    alert("Demo application submitted successfully!");

    showScreen("tracking");
});

// Admin approve or reject
function updateStatus(status) {
    applicationStatus = status;

    updateStatusDisplay();

    alert("Application status updated to " + status);
}

// Update application status everywhere
function updateStatusDisplay() {
    const statusElements = [
        document.querySelector("#tracking .status"),
        document.getElementById("adminStatus")
    ];

    statusElements.forEach(element => {
        element.textContent = applicationStatus;

        element.className = "status " + applicationStatus.toLowerCase();
    });

    const trackingMessage = document.querySelector("#tracking .info-card p:last-child");

    if (trackingMessage) {
        trackingMessage.textContent =
            applicationStatus === "Pending"
            ? "Your application is waiting for admin review."
            : "Your application has been " + applicationStatus.toLowerCase() + ".";
    }
}

// Logout
function logout() {
    showScreen("welcome");
}