// =====================================================================
// GCET Jammu College Website - Student Registration & Login System
// Beginner-Friendly JavaScript covering all Web Technology Lab tasks
// =====================================================================

// ---------------------------------------------------------------------
// 1. DEFAULT STUDENT RECORDS & STORAGE HELPERS (localStorage / JSON)
// ---------------------------------------------------------------------
const defaultStudents = [
    {
        roll: "A11",
        name: "Akshit Nargotra",
        email: "akshit@gcet.edu",
        mobile: "9876543210",
        branch: "Computers",
        semester: "3rd",
        gender: "Male",
        password: "111",
        marks: "74%",
        sgpa: "7.75",
        attendance: "92%"
    },
    {
        roll: "B22",
        name: "Riya Gupta",
        email: "riya@gcet.edu",
        mobile: "9876543211",
        branch: "Computers",
        semester: "3rd",
        gender: "Female",
        password: "222",
        marks: "88%",
        sgpa: "8.65",
        attendance: "91%"
    },
    {
        roll: "C33",
        name: "Kabir Singh",
        email: "kabir@gcet.edu",
        mobile: "9876543212",
        branch: "Electronics",
        semester: "3rd",
        gender: "Male",
        password: "333",
        marks: "79%",
        sgpa: "7.90",
        attendance: "89%"
    }
];

// Regular Expressions for validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobileRegex = /^[0-9]{10}$/;

// Read all student records from localStorage (seed defaults if empty)
const getStudents = () => {
    const data = localStorage.getItem("gcetStudents");
    if (!data) {
        localStorage.setItem("gcetStudents", JSON.stringify(defaultStudents));
        return defaultStudents;
    }
    return JSON.parse(data);
};

// Save updated student records array back to localStorage
const saveStudents = (list) => {
    localStorage.setItem("gcetStudents", JSON.stringify(list));
};

// Helper to check password strength (Weak, Medium, Strong)
const getPasswordStrength = (pwd) => {
    if (pwd.length < 6) return { text: "Weak (min 6 chars)", color: "#d32f2f" };
    const hasLetter = /[a-zA-Z]/.test(pwd);
    const hasNumber = /[0-9]/.test(pwd);
    const hasSpecial = /[^a-zA-Z0-9]/.test(pwd);
    if (pwd.length >= 8 && hasLetter && hasNumber && hasSpecial) {
        return { text: "Strong", color: "#2e7d32" };
    }
    return { text: "Medium", color: "#ed6c02" };
};

// Helper to display inline success / error messages
const showMessage = (element, text, isError) => {
    if (!element) return;
    element.style.color = isError ? "#d32f2f" : "#2e7d32";
    element.textContent = text;
};

// Helper to toggle password visibility (Show / Hide)
const togglePassword = (inputId, btn) => {
    const field = document.getElementById(inputId);
    if (!field) return;
    if (field.type === "password") {
        field.type = "text";
        btn.textContent = "Hide";
    } else {
        field.type = "password";
        btn.textContent = "Show";
    }
};

// ---------------------------------------------------------------------
// 2. INITIALIZE ALL PAGE FEATURES ON LOAD
// ---------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", function () {
    getStudents();          // Ensure default students exist in localStorage
    addHelperStyles();      // Add clean styling for layout fixes & Dark Mode
    setupDarkMode();        // Dark / Light mode toggle (top-right fixed)
    setupMobileMenu();      // Mobile navigation menu toggle
    setupHomePage();        // Live clock, Show/Hide info, Card hover
    setupRegistration();    // Student Registration on form.html
    setupLoginPage();       // Advanced Login + Forgot Password on login.html
    setupDashboard();       // Protected Dashboard, Profile Edit, Change Password
    setupGallery();         // Interactive Photo Gallery lightbox
});

// ---------------------------------------------------------------------
// 3. HELPER CSS STYLES (Layout Fixes, Sidebar, Dark Mode, Lightbox)
// ---------------------------------------------------------------------
function addHelperStyles() {
    const style = document.createElement("style");
    style.textContent = `
        /* Fix Login page heading overlapping college logo */
        header.Login h1 { text-align: center; padding: 45px 180px 0 210px; }

        /* Fix Student Dashboard Layout, Sidebar Alignment & 4-Card Grid */
        .page { display: flex; align-items: stretch; }
        .page main { flex: 1; min-width: 0; }
        .Profile_container { width: 100% !important; height: auto !important; }

        nav.sidebar {
            width: 220px !important;
            min-width: 220px;
            height: auto !important;
            min-height: calc(100vh - 200px);
            padding: 30px 24px !important;
            gap: 24px !important;
            text-align: left !important;
            align-items: flex-start !important;
            box-sizing: border-box;
        }
        nav.sidebar a {
            margin: 0 !important;
            padding: 6px 0;
            width: 100%;
            text-align: left !important;
            text-decoration: none;
            white-space: nowrap;
        }
        nav.sidebar a h2 {
            margin: 0;
            font-size: 22px;
            text-align: left !important;
            text-transform: capitalize;
        }

        .info {
            height: auto !important;
            font-size: 18px !important;
            line-height: 1.6;
        }
        .info h2 { font-size: 30px; margin-bottom: 8px; }

        #Details {
            display: grid !important;
            grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
            gap: 20px !important;
            position: static !important;
            margin-top: 25px !important;
            width: 100% !important;
            box-sizing: border-box;
        }
        #Details .feature-card {
            width: 100% !important;
            height: auto !important;
            min-height: 135px;
            padding: 22px 15px !important;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
        }
        #Details .feature-card h3 {
            font-size: 24px;
            text-transform: capitalize;
        }
        #Details .feature-card p {
            margin-top: 14px !important;
            font-size: 22px;
        }
        @media (max-width: 900px) {
            #Details { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }

        /* Reusable button style */
        .js-btn {
            padding: 7px 14px; background: #0d47a1; color: #fff;
            border: 1px solid #fff; border-radius: 6px; cursor: pointer;
            font-size: 14px; margin: 5px 4px;
        }
        .js-btn:hover { background: #1976d2; }
        .js-btn:disabled { background: #888; cursor: not-allowed; }
        .js-btn-small { padding: 4px 10px; font-size: 13px; margin-left: 6px; }

        /* Dark Mode button fixed below Student Login in top-right */
        #themeBtn { position: fixed; top: 85px; right: 25px; z-index: 999; }

        /* Mobile Menu (top nav only, not dashboard sidebar) */
        #menuBtn { display: none; margin: 5px auto; }
        @media (max-width: 768px) {
            #menuBtn { display: inline-block; }
            nav:not(.sidebar).hide-links a { display: none; }
            nav:not(.sidebar) a { display: block; margin: 10px 0; }
        }

        /* Dark Mode Colors */
        body.dark, body.dark main, body.dark .Profile_container {
            background: #121212 !important; color: #f1f1f1 !important;
        }
        body.dark nav, body.dark .content, body.dark .feature-card,
        body.dark .faculty-container, body.dark .faculty-card,
        body.dark .Login_form, body.dark .form_container,
        body.dark .info, body.dark .js-box {
            background: #1e1e1e !important; color: #f1f1f1 !important;
            border-color: #444 !important;
        }
        body.dark .feature-card { border-top: 4px solid #1976d2 !important; }
        body.dark nav a, body.dark h2, body.dark h3, body.dark a.js-link {
            color: #90caf9 !important;
        }
        body.dark input, body.dark select {
            background: #2c2c2c; color: #fff; border: 1px solid #666;
        }

        /* Clean layout for Registration, Login & Dashboard Panels */
        .js-box {
            background: #fff; border: 2px solid #1565c0; border-radius: 12px;
            padding: 18px; margin-top: 20px; font-size: 16px; text-align: left;
        }
        .js-box input, .js-box select {
            padding: 6px 8px; margin: 5px 4px; border: 1px solid #aaa;
            border-radius: 4px; font-size: 15px;
        }
        .js-row { margin: 10px 0; font-size: 16px; }
        .js-hint { font-size: 13px; color: #555; margin-top: 4px; }
        .js-msg { font-size: 15px; font-weight: bold; margin-top: 10px; }
        .js-link { color: #1565c0; font-weight: bold; cursor: pointer; text-decoration: underline; }

        /* Welcome Toast Notification */
        #welcomeToast {
            position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
            background: #2e7d32; color: #fff; padding: 12px 24px;
            border-radius: 8px; font-weight: bold; z-index: 1100;
            box-shadow: 0 4px 12px rgba(0,0,0,0.25);
        }

        /* Photo Gallery Lightbox */
        #lightbox {
            display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.85);
            justify-content: center; align-items: center; flex-direction: column; z-index: 1000;
        }
        #lightbox img { max-width: 85%; max-height: 75%; border: 4px solid #fff; border-radius: 6px; }
    `;
    document.head.appendChild(style);
}

// ---------------------------------------------------------------------
// 4. DARK / LIGHT MODE TOGGLE (localStorage)
// ---------------------------------------------------------------------
function setupDarkMode() {
    const btn = document.createElement("button");
    btn.id = "themeBtn";
    btn.className = "js-btn";

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        btn.textContent = "Light Mode";
    } else {
        btn.textContent = "Dark Mode";
    }

    btn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        const isDark = document.body.classList.contains("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        btn.textContent = isDark ? "Light Mode" : "Dark Mode";
    });
    document.body.appendChild(btn);
}

// ---------------------------------------------------------------------
// 5. MOBILE NAVIGATION MENU TOGGLE
// ---------------------------------------------------------------------
function setupMobileMenu() {
    const nav = document.querySelector("nav:not(.sidebar)");
    if (!nav) return;

    const btn = document.createElement("button");
    btn.id = "menuBtn";
    btn.className = "js-btn";
    btn.textContent = "Menu";

    nav.classList.add("hide-links");
    nav.prepend(btn);

    btn.addEventListener("click", () => {
        nav.classList.toggle("hide-links");
        btn.textContent = nav.classList.contains("hide-links") ? "Menu" : "Close Menu";
    });
}

// ---------------------------------------------------------------------
// 6. HOMEPAGE FEATURES (Live Clock, Show/Hide Info, Card Hover)
// ---------------------------------------------------------------------
function setupHomePage() {
    const cards = document.querySelectorAll(".feature-card, .faculty-card");
    cards.forEach((card) => {
        card.addEventListener("mouseover", () => { card.style.transform = "translateY(-5px)"; });
        card.addEventListener("mouseout",  () => { card.style.transform = "translateY(0)"; });
    });

    const welcome = document.getElementById("Welcome");
    const about = document.getElementById("About");
    if (!welcome) return;

    // Live Date & Time
    welcome.style.height = "auto";
    const clock = document.createElement("p");
    welcome.appendChild(clock);
    const updateClock = () => {
        clock.textContent = "Current Date & Time: " + new Date().toLocaleString();
    };
    updateClock();
    setInterval(updateClock, 1000);

    // Show / Hide additional college info
    if (about) {
        about.style.height = "auto";
        const extra = document.createElement("p");
        extra.style.display = "none";
        extra.textContent = "GCET Jammu offers B.E. degrees in CSE, ECE, Electrical, Mechanical, and Civil Engineering with modern labs and active student clubs.";

        const btn = document.createElement("button");
        btn.className = "js-btn";
        btn.textContent = "Show More Info";
        btn.addEventListener("click", () => {
            const isHidden = extra.style.display === "none";
            extra.style.display = isHidden ? "block" : "none";
            btn.textContent = isHidden ? "Hide Info" : "Show More Info";
        });
        about.append(extra, btn);
    }
}

// ---------------------------------------------------------------------
// 7. STUDENT REGISTRATION SYSTEM (form.html)
// ---------------------------------------------------------------------
function setupRegistration() {
    const form = document.querySelector(".form_container");
    if (!form) return;

    form.onsubmit = null;
    form.noValidate = true;
    form.style.height = "auto";
    form.style.width = "min(620px, 92%)";
    form.style.textAlign = "left";
    form.querySelectorAll(".form-row").forEach((row) => {
        row.style.fontSize = "20px";
        row.style.marginBottom = "14px";
    });

    const submitBtn = form.querySelector('input[type="submit"]');
    if (submitBtn) submitBtn.style.marginBottom = "10px";

    const nameInput = document.getElementById("username");
    const nameCounter = document.createElement("div");
    nameCounter.className = "js-hint";
    nameCounter.textContent = "Characters typed: 0";
    if (nameInput) nameInput.parentElement.appendChild(nameCounter);

    const extraFields = document.createElement("div");
    extraFields.innerHTML = `
        <div class="form-row" style="font-size:20px; margin-bottom:14px;">
            Roll Number:
            <input type="text" id="rollNumber" placeholder="e.g. CS105">
        </div>
        <div class="form-row" style="font-size:20px; margin-bottom:14px;">
            Semester:
            <select id="semester" style="height:40px; font-size:18px;">
                <option value="">-- Select Semester --</option>
                <option>1st</option><option>2nd</option><option>3rd</option><option>4th</option>
                <option>5th</option><option>6th</option><option>7th</option><option>8th</option>
            </select>
        </div>
        <div class="form-row" style="font-size:20px; margin-bottom:14px;">
            Password:
            <input type="password" id="regPassword" placeholder="Min 6 characters">
            <button type="button" id="toggleRegPass" class="js-btn js-btn-small">Show</button>
            <div id="strengthText" class="js-hint" style="font-weight:bold;"></div>
        </div>
        <div class="form-row" style="font-size:20px; margin-bottom:14px;">
            Confirm Password:
            <input type="password" id="confirmPassword" placeholder="Re-enter password">
            <button type="button" id="toggleConfirmPass" class="js-btn js-btn-small">Show</button>
            <div id="matchText" class="js-hint" style="font-weight:bold;"></div>
        </div>
    `;
    form.insertBefore(extraFields, submitBtn);

    const resetBtn = document.createElement("button");
    resetBtn.type = "reset";
    resetBtn.className = "js-btn";
    resetBtn.textContent = "RESET";

    const msg = document.createElement("p");
    msg.id = "formMsg";
    msg.className = "js-msg";

    const loginLink = document.createElement("p");
    loginLink.style.marginTop = "12px";
    loginLink.innerHTML = 'Already registered? <a class="js-link" href="login.html">Go to Student Login</a>';

    form.append(resetBtn, msg, loginLink);

    const emailInput = document.getElementById("email");
    const mobileInput = document.getElementById("mobile");
    const courseSelect = document.getElementById("Course");
    const rollInput = document.getElementById("rollNumber");
    const semSelect = document.getElementById("semester");
    const passInput = document.getElementById("regPassword");
    const confirmInput = document.getElementById("confirmPassword");
    const strengthText = document.getElementById("strengthText");
    const matchText = document.getElementById("matchText");

    document.getElementById("toggleRegPass").addEventListener("click", function () {
        togglePassword("regPassword", this);
    });
    document.getElementById("toggleConfirmPass").addEventListener("click", function () {
        togglePassword("confirmPassword", this);
    });

    nameInput.addEventListener("input", () => {
        nameCounter.textContent = "Characters typed: " + nameInput.value.length;
    });

    emailInput.addEventListener("input", () => {
        if (emailInput.value.trim() && !emailRegex.test(emailInput.value.trim())) {
            showMessage(msg, "Live Check: Invalid email format (e.g. name@gcet.edu)", true);
        } else {
            msg.textContent = "";
        }
    });

    mobileInput.addEventListener("input", () => {
        if (mobileInput.value.trim() && !mobileRegex.test(mobileInput.value.trim())) {
            showMessage(msg, "Live Check: Mobile number must be 10 digits.", true);
        } else {
            msg.textContent = "";
        }
    });

    passInput.addEventListener("input", () => {
        if (!passInput.value) {
            strengthText.textContent = "";
            return;
        }
        const result = getPasswordStrength(passInput.value);
        strengthText.style.color = result.color;
        strengthText.textContent = "Password Strength: " + result.text;
    });

    confirmInput.addEventListener("input", () => {
        if (!confirmInput.value) {
            matchText.textContent = "";
        } else if (confirmInput.value === passInput.value) {
            matchText.style.color = "#2e7d32";
            matchText.textContent = "Passwords match";
        } else {
            matchText.style.color = "#d32f2f";
            matchText.textContent = "Passwords do not match";
        }
    });

    resetBtn.addEventListener("click", () => {
        msg.textContent = "";
        strengthText.textContent = "";
        matchText.textContent = "";
        nameCounter.textContent = "Characters typed: 0";
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = nameInput.value.trim();
        const roll = rollInput.value.trim().toUpperCase();
        const email = emailInput.value.trim().toLowerCase();
        const mobile = mobileInput.value.trim();
        const branch = courseSelect.value;
        const semester = semSelect.value;
        const genderEl = document.querySelector('input[name="Gender"]:checked');
        const password = passInput.value;
        const confirmPassword = confirmInput.value;

        if (!name) return showMessage(msg, "Please enter your Full Name.", true);
        if (!roll) return showMessage(msg, "Please enter your Roll Number.", true);
        if (!emailRegex.test(email)) return showMessage(msg, "Please enter a valid Email Address.", true);
        if (!genderEl) return showMessage(msg, "Please select your Gender.", true);
        if (!mobileRegex.test(mobile)) return showMessage(msg, "Mobile Number must be exactly 10 digits.", true);
        if (!branch) return showMessage(msg, "Please select a Branch.", true);
        if (!semester) return showMessage(msg, "Please select a Semester.", true);
        if (password.length < 6) return showMessage(msg, "Password must be at least 6 characters.", true);
        if (password !== confirmPassword) return showMessage(msg, "Password and Confirm Password do not match.", true);

        const allStudents = getStudents();
        const duplicates = allStudents.filter(
            (s) => s.email.toLowerCase() === email || s.roll.toUpperCase() === roll
        );
        if (duplicates.length > 0) {
            return showMessage(msg, "A student with this Email or Roll Number is already registered.", true);
        }

        const newStudent = {
            roll: roll,
            name: name,
            email: email,
            mobile: mobile,
            branch: branch,
            semester: semester,
            gender: genderEl.value,
            password: password,
            marks: "N/A",
            sgpa: "N/A",
            attendance: "100%"
        };
        allStudents.push(newStudent);
        saveStudents(allStudents);

        form.reset();
        strengthText.textContent = "";
        matchText.textContent = "";
        nameCounter.textContent = "Characters typed: 0";
        showMessage(msg, "Registration successful! You can now log in with Roll No (" + roll + ") or Email.", false);
    });
}

// ---------------------------------------------------------------------
// 8. ADVANCED LOGIN SYSTEM + FORGOT PASSWORD (login.html)
// ---------------------------------------------------------------------
function setupLoginPage() {
    const box = document.querySelector(".Login_form");
    if (!box) return;

    box.style.width = "min(520px, 92%)";

    const form = box.querySelector("form");
    const userInput = document.getElementById("email");
    const passInput = document.getElementById("password");
    const rememberBox = document.getElementById("Remember_me");
    const loginBtn = box.querySelector('input[type="submit"], button');

    userInput.type = "text";
    userInput.placeholder = "Email or Roll No (e.g. A11)";
    if (userInput.previousSibling) {
        userInput.previousSibling.textContent = "Email / Roll No: ";
    }

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "js-btn js-btn-small";
    toggleBtn.textContent = "Show";
    toggleBtn.addEventListener("click", () => togglePassword("password", toggleBtn));
    passInput.parentElement.appendChild(toggleBtn);

    const remembered = localStorage.getItem("rememberedUser");
    if (remembered) {
        userInput.value = remembered;
        if (rememberBox) rememberBox.checked = true;
    }

    form.removeAttribute("action");
    form.noValidate = true;
    form.onsubmit = null;
    loginBtn.type = "button";
    loginBtn.id = "loginBtn";

    const msg = document.createElement("p");
    msg.id = "loginMsg";
    msg.className = "js-msg";

    const links = document.createElement("div");
    links.style.cssText = "text-align:center; margin-top:12px; font-size:15px;";
    links.innerHTML = `
        <a id="openForgot" class="js-link">Forgot Password?</a> &nbsp;|&nbsp;
        <a href="form.html" class="js-link">New Student? Register</a>
        <p class="js-hint" style="margin-top:8px;">Demo: <b>A11 / 111</b> | <b>B22 / 222</b> | <b>C33 / 333</b></p>
    `;

    const forgotBox = document.createElement("div");
    forgotBox.id = "forgotBox";
    forgotBox.className = "js-box";
    forgotBox.style.display = "none";
    forgotBox.innerHTML = `
        <h3>Forgot Password</h3>
        <div class="js-row">
            Registered Email: <input type="email" id="fpEmail" placeholder="Enter your email">
            <button type="button" id="fpVerifyBtn" class="js-btn">Verify Email</button>
        </div>
        <div id="fpResetArea" style="display:none;">
            <div class="js-row">
                New Password: <input type="password" id="fpNewPass" placeholder="Min 6 chars">
                <button type="button" id="fpToggle" class="js-btn js-btn-small">Show</button>
            </div>
            <div class="js-row">
                Confirm Password: <input type="password" id="fpConfirmPass" placeholder="Confirm password">
            </div>
            <button type="button" id="fpSaveBtn" class="js-btn">Reset Password</button>
        </div>
        <p id="fpMsg" class="js-msg"></p>
    `;

    box.append(msg, links, forgotBox);

    let failedAttempts = 0;

    const doLogin = () => {
        const identifier = userInput.value.trim().toLowerCase();
        const password = passInput.value;

        if (!identifier || !password) {
            return showMessage(msg, "Please enter both Email/Roll Number and Password.", true);
        }

        const allStudents = getStudents();
        const student = allStudents.find(
            (s) =>
                (s.email.toLowerCase() === identifier || s.roll.toLowerCase() === identifier) &&
                s.password === password
        );

        if (student) {
            if (rememberBox && rememberBox.checked) {
                localStorage.setItem("rememberedUser", userInput.value.trim());
            } else {
                localStorage.removeItem("rememberedUser");
            }

            sessionStorage.setItem("loggedInStudent", JSON.stringify(student));
            sessionStorage.setItem("justLoggedIn", "yes");
            showMessage(msg, "Login successful! Redirecting to dashboard...", false);
            setTimeout(() => { window.location.href = "dashboard.html"; }, 500);
        } else {
            failedAttempts++;
            const remaining = 3 - failedAttempts;
            if (remaining > 0) {
                showMessage(msg, "Invalid credentials. Attempts left: " + remaining, true);
            } else {
                loginBtn.disabled = true;
                showMessage(msg, "Too many failed attempts! Login disabled for 15 seconds.", true);
                setTimeout(() => {
                    failedAttempts = 0;
                    loginBtn.disabled = false;
                    showMessage(msg, "You can try logging in again.", false);
                }, 15000);
            }
        }
    };

    loginBtn.addEventListener("click", doLogin);

    let verifiedEmail = "";
    const fpMsg = document.getElementById("fpMsg");
    const fpResetArea = document.getElementById("fpResetArea");

    document.getElementById("openForgot").addEventListener("click", () => {
        forgotBox.style.display = forgotBox.style.display === "none" ? "block" : "none";
        fpMsg.textContent = "";
    });

    document.getElementById("fpToggle").addEventListener("click", function () {
        togglePassword("fpNewPass", this);
    });

    document.getElementById("fpVerifyBtn").addEventListener("click", () => {
        const email = document.getElementById("fpEmail").value.trim().toLowerCase();
        if (!emailRegex.test(email)) {
            return showMessage(fpMsg, "Please enter a valid email address.", true);
        }

        const exists = getStudents().find((s) => s.email.toLowerCase() === email);
        if (exists) {
            verifiedEmail = email;
            fpResetArea.style.display = "block";
            showMessage(fpMsg, "Email verified for " + exists.name + ". Enter your new password.", false);
        } else {
            fpResetArea.style.display = "none";
            showMessage(fpMsg, "No student account found with this email.", true);
        }
    });

    document.getElementById("fpSaveBtn").addEventListener("click", () => {
        const newPass = document.getElementById("fpNewPass").value;
        const confirmPass = document.getElementById("fpConfirmPass").value;

        if (newPass.length < 6) {
            return showMessage(fpMsg, "New password must be at least 6 characters.", true);
        }
        if (newPass !== confirmPass) {
            return showMessage(fpMsg, "New password and Confirm password do not match.", true);
        }

        const allStudents = getStudents();
        const student = allStudents.find((s) => s.email.toLowerCase() === verifiedEmail);
        if (student) {
            student.password = newPass;
            saveStudents(allStudents);
            fpResetArea.style.display = "none";
            document.getElementById("fpNewPass").value = "";
            document.getElementById("fpConfirmPass").value = "";
            showMessage(fpMsg, "Password updated successfully! You can now log in.", false);
        }
    });
}

function validateLogin() { return false; }

// ---------------------------------------------------------------------
// 9. PROTECTED STUDENT DASHBOARD, PROFILE MANAGEMENT & CHANGE PASSWORD
// ---------------------------------------------------------------------
function setupDashboard() {
    const infoBox = document.querySelector(".info");
    if (!infoBox) return;

    const savedSession = sessionStorage.getItem("loggedInStudent");
    if (!savedSession) {
        alert("Please log in first to access the Student Dashboard.");
        window.location.href = "login.html";
        return;
    }

    // Keep sidebar links visible but inactive (Logout stays active)
    document.querySelectorAll('.sidebar a[href="#"]').forEach((link) => {
        link.addEventListener("click", (e) => e.preventDefault());
    });

    let currentStudent = JSON.parse(savedSession);

    // Show Welcome Notification once after login
    if (sessionStorage.getItem("justLoggedIn") === "yes") {
        sessionStorage.removeItem("justLoggedIn");
        const toast = document.createElement("div");
        toast.id = "welcomeToast";
        toast.textContent = "Welcome back, " + currentStudent.name + "!";
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3500);
    }

    // Auto Logout after 5 minutes of inactivity
    let idleTimer;
    const resetIdleTimer = () => {
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => {
            alert("Session expired due to inactivity. Please log in again.");
            sessionStorage.removeItem("loggedInStudent");
            window.location.href = "login.html";
        }, 5 * 60 * 1000);
    };
    ["mousemove", "keydown", "click"].forEach((evt) => window.addEventListener(evt, resetIdleTimer));
    resetIdleTimer();

    const container = document.querySelector(".Profile_container") || document.querySelector("main");

    // Render Profile Details dynamically without page reload
    const renderProfile = () => {
        infoBox.innerHTML = `
            <h2>Welcome, ${currentStudent.name}!</h2>
            <div><b>Roll Number:</b> ${currentStudent.roll} &nbsp;|&nbsp; <b>Branch:</b> ${currentStudent.branch} &nbsp;|&nbsp; <b>Semester:</b> ${currentStudent.semester}</div>
            <div><b>Email:</b> ${currentStudent.email} &nbsp;|&nbsp; <b>Mobile:</b> ${currentStudent.mobile}</div>
            <div style="margin-top:12px;">
                <button type="button" id="openEditBtn" class="js-btn">Edit Profile</button>
                <button type="button" id="openChangePassBtn" class="js-btn">Change Password</button>
            </div>
        `;

        document.getElementById("openEditBtn").addEventListener("click", () => {
            editBox.style.display = editBox.style.display === "none" ? "block" : "none";
            changePassBox.style.display = "none";
        });

        document.getElementById("openChangePassBtn").addEventListener("click", () => {
            changePassBox.style.display = changePassBox.style.display === "none" ? "block" : "none";
            editBox.style.display = "none";
        });
    };

    const cards = document.querySelectorAll("#Details .feature-card p");
    if (cards.length >= 3) {
        cards[0].textContent = currentStudent.marks || "N/A";
        cards[1].textContent = currentStudent.sgpa || "N/A";
        cards[2].textContent = currentStudent.attendance || "N/A";
    }

    const editBox = document.createElement("section");
    editBox.className = "js-box";
    editBox.style.display = "none";
    editBox.innerHTML = `
        <h3>Edit Student Profile</h3>
        <div class="js-row">Full Name: <input type="text" id="editName" value="${currentStudent.name}"></div>
        <div class="js-row">Email Address: <input type="email" id="editEmail" value="${currentStudent.email}"></div>
        <div class="js-row">Mobile Number: <input type="tel" id="editMobile" value="${currentStudent.mobile}"></div>
        <button type="button" id="saveProfileBtn" class="js-btn">Save Changes</button>
        <p id="editMsg" class="js-msg"></p>
    `;

    const changePassBox = document.createElement("section");
    changePassBox.className = "js-box";
    changePassBox.style.display = "none";
    changePassBox.innerHTML = `
        <h3>Change Password</h3>
        <div class="js-row">
            Current Password: <input type="password" id="currPass">
            <button type="button" id="tCurr" class="js-btn js-btn-small">Show</button>
        </div>
        <div class="js-row">
            New Password: <input type="password" id="newPass">
            <button type="button" id="tNew" class="js-btn js-btn-small">Show</button>
            <span id="cpStrength" style="font-weight:bold; margin-left:8px;"></span>
        </div>
        <div class="js-row">
            Confirm New Password: <input type="password" id="confNewPass">
        </div>
        <button type="button" id="savePassBtn" class="js-btn">Update Password</button>
        <p id="cpMsg" class="js-msg"></p>
    `;

    const calcBox = document.createElement("section");
    calcBox.className = "js-box";
    calcBox.innerHTML = `
        <h3>Student Marks Calculator</h3>
        <p>Enter marks (0 to 100) for 5 subjects:</p>
        <input type="number" class="mark-inp" style="width:75px;" placeholder="Sub 1">
        <input type="number" class="mark-inp" style="width:75px;" placeholder="Sub 2">
        <input type="number" class="mark-inp" style="width:75px;" placeholder="Sub 3">
        <input type="number" class="mark-inp" style="width:75px;" placeholder="Sub 4">
        <input type="number" class="mark-inp" style="width:75px;" placeholder="Sub 5"><br>
        <button type="button" id="calcBtn" class="js-btn">Calculate</button>
        <p id="calcResult" class="js-msg"></p>
    `;

    container.append(editBox, changePassBox, calcBox);
    renderProfile();

    document.getElementById("saveProfileBtn").addEventListener("click", () => {
        const newName = document.getElementById("editName").value.trim();
        const newEmail = document.getElementById("editEmail").value.trim().toLowerCase();
        const newMobile = document.getElementById("editMobile").value.trim();
        const editMsg = document.getElementById("editMsg");

        if (!newName) return showMessage(editMsg, "Name cannot be empty.", true);
        if (!emailRegex.test(newEmail)) return showMessage(editMsg, "Enter a valid email address.", true);
        if (!mobileRegex.test(newMobile)) return showMessage(editMsg, "Mobile number must be 10 digits.", true);

        const allStudents = getStudents();
        const duplicateEmail = allStudents.find(
            (s) => s.email.toLowerCase() === newEmail && s.roll !== currentStudent.roll
        );
        if (duplicateEmail) {
            return showMessage(editMsg, "This email is already used by another student.", true);
        }

        const record = allStudents.find((s) => s.roll === currentStudent.roll);
        if (record) {
            record.name = newName;
            record.email = newEmail;
            record.mobile = newMobile;
            saveStudents(allStudents);
            currentStudent = record;
            sessionStorage.setItem("loggedInStudent", JSON.stringify(currentStudent));
            renderProfile();
            showMessage(editMsg, "Profile updated successfully!", false);
        }
    });

    document.getElementById("tCurr").addEventListener("click", function () { togglePassword("currPass", this); });
    document.getElementById("tNew").addEventListener("click", function () { togglePassword("newPass", this); });

    document.getElementById("newPass").addEventListener("input", function () {
        const sp = document.getElementById("cpStrength");
        if (!this.value) { sp.textContent = ""; return; }
        const s = getPasswordStrength(this.value);
        sp.style.color = s.color;
        sp.textContent = s.text;
    });

    document.getElementById("savePassBtn").addEventListener("click", () => {
        const curr = document.getElementById("currPass").value;
        const next = document.getElementById("newPass").value;
        const conf = document.getElementById("confNewPass").value;
        const cpMsg = document.getElementById("cpMsg");

        if (!curr || !next || !conf) return showMessage(cpMsg, "Please fill all password fields.", true);
        if (curr !== currentStudent.password) return showMessage(cpMsg, "Current password is incorrect.", true);
        if (next.length < 6) return showMessage(cpMsg, "New password must be at least 6 characters.", true);
        if (next !== conf) return showMessage(cpMsg, "New password and Confirm password do not match.", true);

        const allStudents = getStudents();
        const record = allStudents.find((s) => s.roll === currentStudent.roll);
        if (record) {
            record.password = next;
            saveStudents(allStudents);
            currentStudent = record;
            sessionStorage.setItem("loggedInStudent", JSON.stringify(currentStudent));
            document.getElementById("currPass").value = "";
            document.getElementById("newPass").value = "";
            document.getElementById("confNewPass").value = "";
            document.getElementById("cpStrength").textContent = "";
            showMessage(cpMsg, "Password changed successfully!", false);
        }
    });

    document.getElementById("calcBtn").addEventListener("click", () => {
        const inputs = document.querySelectorAll(".mark-inp");
        const out = document.getElementById("calcResult");
        let total = 0;

        for (let i = 0; i < inputs.length; i++) {
            const val = Number(inputs[i].value);
            if (inputs[i].value === "" || val < 0 || val > 100) {
                return showMessage(out, "Enter marks between 0 and 100 for all 5 subjects.", true);
            }
            total += val;
        }
        const pct = (total / 500) * 100;
        let grade = "F";
        if (pct >= 90) grade = "A+";
        else if (pct >= 80) grade = "A";
        else if (pct >= 70) grade = "B";
        else if (pct >= 60) grade = "C";
        else if (pct >= 50) grade = "D";

        showMessage(out, `Total: ${total}/500 | Percentage: ${pct.toFixed(2)}% | Grade: ${grade}`, false);
    });
}

function showSection() {}

function confirmLogout() {
    if (confirm("Are you sure you want to log out?")) {
        sessionStorage.removeItem("loggedInStudent");
        window.location.href = "login.html";
    }
    return false;
}

// ---------------------------------------------------------------------
// 10. PHOTO GALLERY POPUP (gallery.html)
// ---------------------------------------------------------------------
function setupGallery() {
    const imgs = document.querySelectorAll(".gallery img");
    if (imgs.length === 0) return;

    const lb = document.createElement("div");
    lb.id = "lightbox";
    lb.innerHTML = '<img id="bigImg"><button type="button" class="js-btn">Close</button>';
    document.body.appendChild(lb);

    imgs.forEach((img) => {
        img.style.cursor = "pointer";
        img.addEventListener("click", () => {
            document.getElementById("bigImg").src = img.src;
            lb.style.display = "flex";
        });
    });

    lb.addEventListener("click", () => { lb.style.display = "none"; });
}

function viewImage() {}
