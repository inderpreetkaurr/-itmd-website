/* ============================================================
   TAB-BASED NAVIGATION
   Each nav link shows only its assigned section group.
   The Contact section is hidden until "Contact" is clicked.
============================================================ */

// Map each nav tab id → array of section ids to show
const TAB_MAP = {
    "home":         ["home", "home-info", "home-sponsors"],
    "about":        ["about", "conference", "timeline", "core-team"],
    "themes":       ["themes"],
    "publications": ["publications"],
    "speakers":     ["speakers"],
    "committee":    ["committee"],
    "workshop":     ["workshop"],
    "sponsors":     ["sponsors"],
    "registration": ["registration", "tourist"],
    "contact":      ["contact"]
};

// Collect ALL section ids that are managed by the tab system
const ALL_SECTION_IDS = [...new Set(Object.values(TAB_MAP).flat())];

function showTab(tabId) {
    // Hide every managed section
    ALL_SECTION_IDS.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove("tab-visible");
    });

    // Show only sections for this tab
    const toShow = TAB_MAP[tabId] || [];
    toShow.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add("tab-visible");
    });

    // Update active nav link
    document.querySelectorAll(".nav-links a").forEach(a => a.classList.remove("active-tab"));
    const activeLink = document.querySelector(`.nav-links a[href="#${tabId}"]`);
    if (activeLink) activeLink.classList.add("active-tab");

    // Scroll to top of page on tab switch
    window.scrollTo({ top: 0, behavior: "smooth" });

    // If switching to committee, trigger card animations
    if (tabId === "committee") {
        setTimeout(() => {
            document.querySelectorAll(".committee-card").forEach(card => card.classList.add("show"));
        }, 200);
    }

    // Store active tab in URL hash
    history.replaceState(null, "", `#${tabId}`);
}

// Wire nav links
document.querySelectorAll(".nav-links a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", e => {
        e.preventDefault();
        const tabId = anchor.getAttribute("href").replace("#", "");
        if (TAB_MAP[tabId]) {
            showTab(tabId);
        }
        navLinks.classList.remove("active");
    });
});

// "Register Now" hero button → go to registration tab
document.querySelectorAll("button, a").forEach(el => {
    if (el.getAttribute("onclick") && el.getAttribute("onclick").includes("registration")) {
        el.removeAttribute("onclick");
        el.addEventListener("click", e => {
            e.preventDefault();
            showTab("registration");
        });
    }
    // popup register button
    if (el.classList.contains("popup-btn") && el.getAttribute("href") === "#registration") {
        el.addEventListener("click", e => {
            e.preventDefault();
            document.getElementById("popup-overlay").classList.remove("active");
            document.getElementById("register-popup").classList.remove("active");
            showTab("registration");
        });
    }
});

// Mobile Navbar Toggle
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Slideshow
let slideIndex = 0;
showSlides();

function showSlides() {
    let slides = document.getElementsByClassName("slide");
    for (let s of slides) s.style.display = "none";
    slideIndex++;
    if (slideIndex > slides.length) slideIndex = 1;
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 2500);
}

/* ============================
   AUTO POPUP ON PAGE LOAD
============================ */
window.addEventListener("load", () => {
    // Determine initial tab from URL hash, default to "home"
    const hash = window.location.hash.replace("#", "");
    const startTab = TAB_MAP[hash] ? hash : "home";
    showTab(startTab);

    setTimeout(() => {
        document.getElementById("popup-overlay").classList.add("active");
        document.getElementById("register-popup").classList.add("active");
    }, 1200);
});

/* ============================
   CLOSE POPUP
============================ */
document.querySelector(".popup-close").addEventListener("click", () => {
    document.getElementById("popup-overlay").classList.remove("active");
    document.getElementById("register-popup").classList.remove("active");
});

document.getElementById("popup-overlay").addEventListener("click", () => {
    document.getElementById("popup-overlay").classList.remove("active");
    document.getElementById("register-popup").classList.remove("active");
});
