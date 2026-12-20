// Extreme Weather Alert - main script

document.addEventListener("DOMContentLoaded", () => {
    // Keep the footer year current
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
});
