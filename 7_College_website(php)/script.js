// ===================================================
// GCET Jammu Website - Simple & Beginner-Friendly JS
// ===================================================

const students = [
    { roll: "A11", password: "111", name: "Akshit Nargotra", email: "akshit@gcet.edu", mobile: "9876543210", branch: "CSE", semester: "3rd", marks: "74%", sgpa: "7.75", attendance: "92%" },
    { roll: "B22", password: "222", name: "Riya Gupta",      email: "riya@gcet.edu",   mobile: "9876543211", branch: "CSE", semester: "3rd", marks: "88%", sgpa: "8.65", attendance: "91%" },
    { roll: "C33", password: "333", name: "Kabir Singh",     email: "kabir@gcet.edu",  mobile: "9876543212", branch: "IT",  semester: "3rd", marks: "79%", sgpa: "7.90", attendance: "89%" }
];

document.addEventListener("DOMContentLoaded", function () {
    addStyles();
    setupDarkMode();
    setupMobileMenu();
    setupHome();
    setupLogin();
    setupPortal();
    setupGallery();
});

function addStyles() {
    const style = document.createElement("style");
    style.textContent = `
        header.Login h1 { text-align: center; padding: 45px 180px 0 210px; }
        .page { display: flex; align-items: stretch; }
        .page main { flex: 1; min-width: 0; }
        .Profile_container { width: 100% !important; height: auto !important; }
        nav.sidebar { width: 220px !important; height: auto !important; min-height: calc(100vh - 200px); padding: 30px 24px !important; gap: 24px !important; text-align: left !important; }
        nav.sidebar a { margin: 0 !important; width: 100%; text-align: left !important; text-decoration: none; white-space: nowrap; }
        nav.sidebar a h2 { margin: 0; font-size: 22px; text-align: left !important; text-transform: capitalize; }
        .info { height: auto !important; font-size: 18px !important; line-height: 1.6; }
        #Details { display: grid !important; grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 20px !important; position: static !important; margin-top: 25px !important; width: 100% !important; }
        #Details .feature-card { width: 100% !important; height: auto !important; min-height: 130px; box-sizing: border-box; }
        .js-btn { padding: 7px 14px; background: #0d47a1; color: #fff; border: 1px solid #fff; border-radius: 6px; cursor: pointer; font-size: 14px; margin: 5px 4px; }
        #themeBtn { position: fixed; top: 85px; right: 25px; z-index: 999; }
        #menuBtn { display: none; margin: 5px auto; }
        @media (max-width: 768px) {
            #menuBtn { display: inline-block; }
            nav:not(.sidebar):not(.open) a { display: none; }
            nav:not(.sidebar).open a { display: block; margin: 10px 0; }
        }
        body.dark, body.dark main, body.dark .Profile_container { background: #121212 !important; color: #f1f1f1 !important; }
        body.dark nav, body.dark .content, body.dark .feature-card, body.dark .faculty-container,
        body.dark .faculty-card, body.dark .Login_form, body.dark .form_container,
        body.dark .info, body.dark .js-box { background: #1e1e1e !important; color: #f1f1f1 !important; border-color: #444 !important; }
        body.dark nav a, body.dark h2, body.dark h3 { color: #90caf9 !important; }
        body.dark input, body.dark select { background: #2c2c2c; color: #fff; border: 1px solid #666; }
        .js-box { background: #fff; border: 2px solid #1565c0; border-radius: 12px; padding: 18px; margin-top: 20px; font-size: 16px; text-align: left; }
        .js-box input { width: 70px; padding: 5px; margin: 4px; border: 1px solid #aaa; border-radius: 4px; }
        #lightbox { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.85); justify-content: center; align-items: center; flex-direction: column; z-index: 1000; }
        #lightbox img { max-width: 85%; max-height: 75%; border: 4px solid #fff; border-radius: 8px; }
    `;
    document.head.appendChild(style);
}

// Dark / Light Mode (localStorage)
function setupDarkMode() {
    const btn = document.createElement("button");
    btn.id = "themeBtn";
    btn.className = "js-btn";
    if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");
    btn.textContent = document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
    btn.addEventListener("click", function () {
        document.body.classList.toggle("dark");
        const dark = document.body.classList.contains("dark");
        localStorage.setItem("theme", dark ? "dark" : "light");
        btn.textContent = dark ? "Light Mode" : "Dark Mode";
    });
    document.body.appendChild(btn);
}

// Mobile Menu
function setupMobileMenu() {
    const nav = document.querySelector("nav:not(.sidebar)");
    if (!nav) return;
    const btn = document.createElement("button");
    btn.id = "menuBtn";
    btn.className = "js-btn";
    btn.textContent = "Menu";
    nav.prepend(btn);
    btn.addEventListener("click", function () {
        nav.classList.toggle("open");
        btn.textContent = nav.classList.contains("open") ? "Close Menu" : "Menu";
    });
}

// Homepage Live Clock & Show/Hide Info
function setupHome() {
    const welcome = document.getElementById("Welcome");
    const about = document.getElementById("About");
    if (!welcome) return;

    welcome.style.height = "auto";
    const clock = document.createElement("p");
    welcome.appendChild(clock);
    function updateTime() { clock.textContent = "Current Date & Time: " + new Date().toLocaleString(); }
    updateTime();
    setInterval(updateTime, 1000);

    if (about) {
        about.style.height = "auto";
        const extra = document.createElement("p");
        extra.style.display = "none";
        extra.textContent = "GCET Jammu offers B.E. degrees in CSE, ECE, Electrical, Mechanical, and Civil Engineering.";
        const btn = document.createElement("button");
        btn.className = "js-btn";
        btn.textContent = "Show More Info";
        btn.addEventListener("click", function () {
            const hidden = extra.style.display === "none";
            extra.style.display = hidden ? "block" : "none";
            btn.textContent = hidden ? "Hide Info" : "Show More Info";
        });
        about.append(extra, btn);
    }
}

// Student Login (sessionStorage)
function setupLogin() {
    const box = document.querySelector(".Login_form");
    if (!box) return;
    const form = box.querySelector("form");
    const userInput = document.getElementById("email");
    const loginBtn = box.querySelector('input[type="submit"], button');

    userInput.type = "text";
    userInput.placeholder = "Ref Name (A11, B22, C33)";
    if (userInput.previousSibling) userInput.previousSibling.textContent = "Ref Name: ";
    form.removeAttribute("action");
    form.onsubmit = null;
    loginBtn.type = "button";
    loginBtn.addEventListener("click", handleLogin);

    const msg = document.createElement("p");
    msg.id = "loginMsg";
    const hint = document.createElement("p");
    hint.style.cssText = "font-size:13px; margin-top:10px;";
    hint.innerHTML = "Demo: <b>A11 / 111</b> | <b>B22 / 222</b> | <b>C33 / 333</b>";
    box.append(msg, hint);
}

function handleLogin() {
    const ref = document.getElementById("email").value.trim().toUpperCase();
    const pass = document.getElementById("password").value;
    const msg = document.getElementById("loginMsg");

    const student = students.find(function (s) { return s.roll === ref && s.password === pass; });
    if (student) {
        sessionStorage.setItem("loggedInStudent", JSON.stringify(student));
        window.location.href = "dashboard.html";
    } else {
        msg.style.color = "red";
        msg.textContent = "Invalid Ref Name or Password.";
    }
    return false;
}
function validateLogin() { return handleLogin(); }

// Student Dashboard & Marks Calculator
function setupPortal() {
    const info = document.querySelector(".info");
    if (!info) return;

    const saved = sessionStorage.getItem("loggedInStudent");
    if (!saved) {
        alert("Please log in first.");
        window.location.href = "login.html";
        return;
    }

    document.querySelectorAll('.sidebar a[href="#"]').forEach(function (a) {
        a.addEventListener("click", function (e) { e.preventDefault(); });
    });

    const s = JSON.parse(saved);
    const container = document.querySelector(".Profile_container") || document.querySelector("main");
    info.innerHTML = `<h2>Welcome, ${s.name}!</h2><div>Ref Name: ${s.roll} | Branch: ${s.branch} | Semester: ${s.semester}</div>`;

    const cards = document.querySelectorAll("#Details .feature-card p");
    if (cards.length >= 3) {
        cards[0].textContent = s.marks;
        cards[1].textContent = s.sgpa;
        cards[2].textContent = s.attendance;
    }

    const calc = document.createElement("section");
    calc.className = "js-box";
    calc.innerHTML = `
        <h3>Student Marks Calculator</h3>
        <input type="number" class="m" placeholder="Sub 1">
        <input type="number" class="m" placeholder="Sub 2">
        <input type="number" class="m" placeholder="Sub 3">
        <input type="number" class="m" placeholder="Sub 4">
        <input type="number" class="m" placeholder="Sub 5"><br>
        <button type="button" id="calcBtn" class="js-btn">Calculate</button>
        <p id="calcOut"></p>
    `;
    container.appendChild(calc);

    document.getElementById("calcBtn").addEventListener("click", function () {
        const inputs = document.querySelectorAll(".m");
        const out = document.getElementById("calcOut");
        let total = 0;
        for (let i = 0; i < inputs.length; i++) {
            const v = Number(inputs[i].value);
            if (inputs[i].value === "" || v < 0 || v > 100) {
                out.style.color = "red";
                out.textContent = "Enter marks between 0 and 100 for all 5 subjects.";
                return;
            }
            total += v;
        }
        const pct = (total / 500) * 100;
        const grade = pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B" : pct >= 60 ? "C" : pct >= 50 ? "D" : "F";
        out.style.color = "green";
        out.textContent = "Total: " + total + "/500 | Percentage: " + pct.toFixed(2) + "% | Grade: " + grade;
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

// Photo Gallery Lightbox
function setupGallery() {
    const imgs = document.querySelectorAll(".gallery img");
    if (!imgs.length) return;
    const lb = document.createElement("div");
    lb.id = "lightbox";
    lb.innerHTML = '<img id="lbImg"><button type="button" class="js-btn">Close</button>';
    document.body.appendChild(lb);
    imgs.forEach(function (img) {
        img.style.cursor = "pointer";
        img.addEventListener("click", function () {
            document.getElementById("lbImg").src = img.src;
            lb.style.display = "flex";
        });
    });
    lb.addEventListener("click", function () { lb.style.display = "none"; });
}
function viewImage() {}
