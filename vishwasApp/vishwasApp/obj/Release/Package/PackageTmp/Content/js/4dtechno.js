let fontSize;

// Get actual size (fix first click issue)
function getFontSize() {
    return parseFloat(window.getComputedStyle(document.documentElement).fontSize);
}

// Font Size Change
function changeFontSize(action) {
    let currentSize = parseFloat(
        window.getComputedStyle(document.documentElement).fontSize
    );

    if (action === 'increase') currentSize += 2;
    if (action === 'decrease') currentSize -= 2;
    if (action === 'normal') currentSize = 16;

    // limit
    if (currentSize < 12) currentSize = 12;
    if (currentSize > 24) currentSize = 24;

    document.documentElement.style.fontSize = currentSize + "px";

    localStorage.setItem("fontSize", currentSize);
}
// Theme Change (safe way)
function changeTheme(theme) {
    document.body.classList.remove(
        "black-theme",
        "white-theme",
        "yellow-theme",
        "blue-theme",
        "orange-theme"
    );

    document.body.classList.add(theme + "-theme");
    localStorage.setItem("theme", theme);
}

// Toggle Toolbar
function toggleToolbar(event) {
    if (event) event.stopPropagation();

    let toolbar = document.getElementById("accessToolbar");
    toolbar.classList.toggle("open");

    localStorage.setItem("toolbarOpen", toolbar.classList.contains("open"));
}

// Load Saved Settings
window.onload = function () {

    let savedFont = localStorage.getItem("fontSize");
    let savedTheme = localStorage.getItem("theme");
    let toolbarState = localStorage.getItem("toolbarOpen");

    let toolbar = document.getElementById("accessToolbar");

    // ✅ Font apply (FIXED)
    if (savedFont) {
        document.documentElement.style.fontSize = parseFloat(savedFont) + "px";
    } else {
        // Default font
        document.documentElement.style.fontSize = "16px";
    }

    // ✅ Theme apply (default black)
    if (savedTheme) {
        changeTheme(savedTheme);
    } else {
        changeTheme("White");
    }

    // ✅ Toolbar default OPEN
    if (toolbarState === null || toolbarState === "true") {
        toolbar.classList.add("open");
    } else {
        toolbar.classList.remove("open");
    }
};

function changeFontSize(action, event) {
    if (event) event.preventDefault(); // 🔥 stop reload

    let currentSize = parseFloat(
        window.getComputedStyle(document.documentElement).fontSize
    );

    if (action === 'increase') currentSize += 2;
    if (action === 'decrease') currentSize -= 2;
    if (action === 'normal') currentSize = 16;

    if (currentSize < 12) currentSize = 12;
    if (currentSize > 24) currentSize = 24;

    document.documentElement.style.fontSize = currentSize + "px";
    localStorage.setItem("fontSize", currentSize);
}



function ShowPopup() {

    $("#MyPopup111").modal("show");
}