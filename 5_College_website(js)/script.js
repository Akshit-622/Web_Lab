// =====================================================
// GCET Jammu College Website - Beginner-Friendly JS
// =====================================================

// 1. Predefined Student Records (Array of Objects)
let students = [
    { roll: "A11", password: "111", name: "Akshit Nargotra", branch: "CSE", semester: "3rd", marks: "74%", sgpa: "7.75", attendance: "92%" },
    { roll: "B22", password: "222", name: "Riya Gupta",      branch: "CSE", semester: "3rd", marks: "88%", sgpa: "8.65", attendance: "91%" },
    { roll: "C33", password: "333", name: "Kabir Singh",     branch: "IT",  semester: "3rd", marks: "79%", sgpa: "7.90", attendance: "89%" }
];

// Run all features once the page loads
window.addEventListener("DOMContentLoaded", function () {
    addBasicStyles();
    setupDarkMode();
    setupMobileMenu();
    setupHomePage();
    setupLoginPage();
    setupDashboard();
    setupAdmissionForm();
    setupGallery();
});

// -----------------------------------------------------
// 2. BASIC CSS FOR JS FEATURES
// -----------------------------------------------------
function addBasicStyles() {
    let style = document.createElement("style");
    style.textContent = `
        /* Fix Login page heading overlapping logo */
        header.Login h1 { text-align: center; padding: 45px 180px 0 210px; }

        /* Simple button style */
        .btn { padding: 7px 14px; background: #0d47a1; color: white; border: 1px solid white; border-radius: 6px; cursor: pointer; margin: 5px; }

        /* Dark Mode button fixed below Student Login (top-right) */
        #themeBtn { position: fixed; top: 85px; right: 25px; z-index: 999; }

        /* Mobile Menu toggle */
        #menuBtn { display: none; margin: 5px auto; }
        @media (max-width: 768px) {
            #menuBtn { display: inline-block; }
            nav.hide-links a { display: none; }
            nav a { display: block; margin: 10px 0; }
        }

        /* Dark Mode colors */
        body.dark, body.dark main, body.dark .Profile_container { background: #121212 !important; color: white !important; }
        body.dark nav, body.dark .content, body.dark .feature-card, body.dark .faculty-container,
        body.dark .faculty-card, body.dark .Login_form, body.dark .form_container,
        body.dark .info, body.dark .calc-box { background: #1e1e1e !important; color: white !important; border-color: #555 !important; }
        body.dark nav a, body.dark h2, body.dark h3 { color: #90caf9 !important; }
        body.dark input, body.dark select { background: #333; color: white; border: 1px solid #666; }

        /* Marks calculator box */
        .calc-box { background: white; border: 2px solid #1565c0; border-radius: 12px; padding: 18px; margin-top: 20px; font-size: 16px; text-align: left; }
        .calc-box input { width: 70px; padding: 5px; margin: 4px; border: 1px solid #aaa; }

        /* Gallery popup (Lightbox) */
        #lightbox { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.85); justify-content: center; align-items: center; flex-direction: column; z-index: 1000; }
        #lightbox img { max-width: 85%; max-height: 75%; border: 4px solid white; }
    `;
    document.head.appendChild(style);
}

// -----------------------------------------------------
// 3. LIGHT / DARK MODE TOGGLE (localStorage)
// -----------------------------------------------------
function setupDarkMode() {
    let btn = document.createElement("button");
    btn.id = "themeBtn";
    btn.className = "btn";

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        btn.textContent = "Light Mode";
    } else {
        btn.textContent = "Dark Mode";
    }

    btn.addEventListener("click", function () {
        document.body.classList.toggle("dark");
        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
            btn.textContent = "Light Mode";
        } else {
            localStorage.setItem("theme", "light");
            btn.textContent = "Dark Mode";
        }
    });

    document.body.appendChild(btn);
}

// -----------------------------------------------------
// 4. MOBILE NAVIGATION MENU
// -----------------------------------------------------
function setupMobileMenu() {
    let nav = document.querySelector("nav:not(.sidebar)");
    if (!nav) return;

    let menuBtn = document.createElement("button");
    menuBtn.id = "menuBtn";
    menuBtn.className = "btn";
    menuBtn.textContent = "Menu";

    nav.classList.add("hide-links");
    nav.prepend(menuBtn);

    menuBtn.addEventListener("click", function () {
        nav.classList.toggle("hide-links");
        if (nav.classList.contains("hide-links")) {
            menuBtn.textContent = "Menu";
        } else {
            menuBtn.textContent = "Close Menu";
        }
    });
}

// -----------------------------------------------------
// 5. HOMEPAGE: LIVE CLOCK, SHOW/HIDE INFO & CARD HOVER
// -----------------------------------------------------
function setupHomePage() {
    // Card hover animation on Home & Faculty pages
    let cards = document.querySelectorAll(".feature-card, .faculty-card");
    for (let i = 0; i < cards.length; i++) {
        cards[i].addEventListener("mouseover", function () {
            this.style.transform = "translateY(-5px)";
        });
        cards[i].addEventListener("mouseout", function () {
            this.style.transform = "translateY(0)";
        });
    }

    let welcome = document.getElementById("Welcome");
    let about = document.getElementById("About");
    if (!welcome) return;

    // Live Date and Time
    welcome.style.height = "auto";
    let clock = document.createElement("p");
    welcome.appendChild(clock);

    function showTime() {
        clock.textContent = "Current Date & Time: " + new Date().toLocaleString();
    }
    showTime();
    setInterval(showTime, 1000);

    // Show / Hide college info button
    if (about) {
        about.style.height = "auto";
        let extraText = document.createElement("p");
        extraText.style.display = "none";
        extraText.textContent = "GCET Jammu offers B.E. degrees in CSE, ECE, Electrical, Mechanical, and Civil Engineering with modern labs and student clubs.";

        let toggleBtn = document.createElement("button");
        toggleBtn.className = "btn";
        toggleBtn.textContent = "Show More Info";

        toggleBtn.addEventListener("click", function () {
            if (extraText.style.display === "none") {
                extraText.style.display = "block";
                toggleBtn.textContent = "Hide Info";
            } else {
                extraText.style.display = "none";
                toggleBtn.textContent = "Show More Info";
            }
        });

        about.appendChild(extraText);
        about.appendChild(toggleBtn);
    }
}

// -----------------------------------------------------
// 6. STUDENT LOGIN SYSTEM (sessionStorage)
// -----------------------------------------------------
function setupLoginPage() {
    let loginBox = document.querySelector(".Login_form");
    if (!loginBox) return;

    let form = loginBox.querySelector("form");
    let userInput = document.getElementById("email");
    let loginBtn = loginBox.querySelector('input[type="submit"], button');

    // Change Email input to Ref Name input
    userInput.type = "text";
    userInput.placeholder = "Ref Name (A11, B22, C33)";
    if (userInput.previousSibling) {
        userInput.previousSibling.textContent = "Ref Name: ";
    }

    // Use normal button click instead of HTML form action
    form.removeAttribute("action");
    form.noValidate = true;
    form.onsubmit = validateLogin;
    loginBtn.type = "button";
    loginBtn.id = "loginBtn";

    let msg = document.createElement("p");
    msg.id = "loginMsg";
    msg.style.fontWeight = "bold";
    loginBox.appendChild(msg);

    let hint = document.createElement("p");
    hint.style.fontSize = "13px";
    hint.innerHTML = "Demo: <b>A11 / 111</b> | <b>B22 / 222</b> | <b>C33 / 333</b>";
    loginBox.appendChild(hint);

    loginBtn.addEventListener("click", checkLogin);
}

function checkLogin() {
    let ref = document.getElementById("email").value.trim().toUpperCase();
    let pass = document.getElementById("password").value;
    let msg = document.getElementById("loginMsg");

    if (ref === "" || pass === "") {
        msg.style.color = "red";
        msg.textContent = "Please enter both Ref Name and Password.";
        return;
    }

    // Check matching student using a simple for loop
    let foundStudent = null;
    for (let i = 0; i < students.length; i++) {
        if (students[i].roll === ref && students[i].password === pass) {
            foundStudent = students[i];
            break;
        }
    }

    if (foundStudent !== null) {
        sessionStorage.setItem("loggedInStudent", JSON.stringify(foundStudent));
        window.location.href = "dashboard.html";
    } else {
        msg.style.color = "red";
        msg.textContent = "Invalid Ref Name or Password.";
    }
}

function validateLogin() {
    checkLogin();
    return false;
}

// -----------------------------------------------------
// 7. STUDENT PORTAL & MARKS CALCULATOR (dashboard.html)
// -----------------------------------------------------
function setupDashboard() {
    let infoBox = document.querySelector(".info");
    if (!infoBox) return;

    // Redirect to login if no student session exists
    let savedData = sessionStorage.getItem("loggedInStudent");
    if (!savedData) {
        alert("Please log in first.");
        window.location.href = "login.html";
        return;
    }

    // Keep sidebar options visible, but do nothing when clicked
    let sidebarLinks = document.querySelectorAll('.sidebar a[href="#"]');
    for (let i = 0; i < sidebarLinks.length; i++) {
        sidebarLinks[i].addEventListener("click", function (event) {
            event.preventDefault();
        });
    }

    let student = JSON.parse(savedData);
    let container = document.querySelector(".Profile_container") || document.querySelector("main");
    let details = document.getElementById("Details");

    container.style.height = "auto";
    infoBox.style.height = "auto";
    if (details) {
        details.style.position = "static";
        details.style.marginTop = "25px";
        details.style.width = "100%";
    }

    // Display logged-in student details
    infoBox.innerHTML =
        "<h2>Welcome, " + student.name + "!</h2>" +
        "<div>Ref Name: " + student.roll + "</div>" +
        "<div>Branch: " + student.branch + " | Semester: " + student.semester + "</div>";

    let cards = document.querySelectorAll("#Details .feature-card p");
    if (cards.length >= 3) {
        cards[0].textContent = student.marks;
        cards[1].textContent = student.sgpa;
        cards[2].textContent = student.attendance;
    }

    // Marks Calculator directly on the main Profile page
    let calcBox = document.createElement("section");
    calcBox.className = "calc-box";
    calcBox.innerHTML = `
        <h3>Student Marks Calculator</h3>
        <p>Enter marks (0 to 100) for 5 subjects:</p>
        <input type="number" class="mark" placeholder="Sub 1">
        <input type="number" class="mark" placeholder="Sub 2">
        <input type="number" class="mark" placeholder="Sub 3">
        <input type="number" class="mark" placeholder="Sub 4">
        <input type="number" class="mark" placeholder="Sub 5"><br>
        <button type="button" id="calcBtn" class="btn">Calculate</button>
        <p id="calcResult" style="font-weight:bold;"></p>
    `;
    container.appendChild(calcBox);

    document.getElementById("calcBtn").addEventListener("click", function () {
        let inputs = document.querySelectorAll(".mark");
        let result = document.getElementById("calcResult");
        let total = 0;

        for (let i = 0; i < inputs.length; i++) {
            let value = Number(inputs[i].value);
            if (inputs[i].value === "" || value < 0 || value > 100) {
                result.style.color = "red";
                result.textContent = "Please enter marks between 0 and 100 for all 5 subjects.";
                return;
            }
            total = total + value;
        }

        let percentage = (total / 500) * 100;
        let grade = "";

        if (percentage >= 90) {
            grade = "A+";
        } else if (percentage >= 80) {
            grade = "A";
        } else if (percentage >= 70) {
            grade = "B";
        } else if (percentage >= 60) {
            grade = "C";
        } else if (percentage >= 50) {
            grade = "D";
        } else {
            grade = "F";
        }

        result.style.color = "green";
        result.textContent = "Total: " + total + "/500 | Percentage: " + percentage.toFixed(2) + "% | Grade: " + grade;
    });
}

function showSection() {}

function confirmLogout() {
    let answer = confirm("Are you sure you want to log out?");
    if (answer === true) {
        sessionStorage.removeItem("loggedInStudent");
        window.location.href = "login.html";
    }
    return false;
}

// -----------------------------------------------------
// 8. ADMISSION FORM VALIDATION (NO REGEX) & RESET
// -----------------------------------------------------
function setupAdmissionForm() {
    let form = document.querySelector(".form_container");
    if (!form) return;

    form.onsubmit = null;
    form.noValidate = true;
    form.style.height = "auto";

    let submitBtn = form.querySelector('input[type="submit"]');
    if (submitBtn) submitBtn.style.marginBottom = "15px";

    let resetBtn = document.createElement("button");
    resetBtn.type = "reset";
    resetBtn.className = "btn";
    resetBtn.textContent = "RESET";
    form.appendChild(resetBtn);

    let msg = document.createElement("p");
    msg.id = "formMsg";
    msg.style.fontWeight = "bold";
    form.appendChild(msg);

    resetBtn.addEventListener("click", function () {
        msg.textContent = "";
    });

    // Change event on Course dropdown
    let courseMenu = document.getElementById("Course");
    courseMenu.addEventListener("change", function () {
        msg.style.color = "green";
        msg.textContent = "Selected Course: " + courseMenu.value;
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let name = document.getElementById("username").value.trim();
        let email = document.getElementById("email").value.trim();
        let mobile = document.getElementById("mobile").value.trim();
        let course = courseMenu.value;
        let gender = document.querySelector('input[name="Gender"]:checked');

        if (name === "") {
            msg.style.color = "red";
            msg.textContent = "Please enter your name.";
            return;
        }

        // Basic email validation without regex
        let atPos = email.indexOf("@");
        let dotPos = email.lastIndexOf(".");
        if (atPos < 1 || dotPos < atPos + 2 || dotPos === email.length - 1 || email.includes(" ")) {
            msg.style.color = "red";
            msg.textContent = "Please enter a valid email address.";
            return;
        }

        if (!gender) {
            msg.style.color = "red";
            msg.textContent = "Please select your gender.";
            return;
        }

        if (mobile.length !== 10 || isNaN(mobile)) {
            msg.style.color = "red";
            msg.textContent = "Please enter a valid 10-digit mobile number.";
            return;
        }

        if (course === "") {
            msg.style.color = "red";
            msg.textContent = "Please select a course.";
            return;
        }

        msg.style.color = "green";
        msg.textContent = "Admission form submitted successfully for " + name + "!";
    });
}

// -----------------------------------------------------
// 9. PHOTO GALLERY POPUP (LIGHTBOX)
// -----------------------------------------------------
function setupGallery() {
    let images = document.querySelectorAll(".gallery img");
    if (images.length === 0) return;

    let lightbox = document.createElement("div");
    lightbox.id = "lightbox";
    lightbox.innerHTML = '<img id="bigImg"><button type="button" class="btn">Close</button>';
    document.body.appendChild(lightbox);

    for (let i = 0; i < images.length; i++) {
        images[i].style.cursor = "pointer";
        images[i].addEventListener("click", function () {
            document.getElementById("bigImg").src = this.src;
            lightbox.style.display = "flex";
        });
    }

    lightbox.addEventListener("click", function () {
        lightbox.style.display = "none";
    });
}

function viewImage() {}
