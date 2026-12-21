// =============================================================
// Extreme Weather Alert - main script
// -------------------------------------------------------------
// Uses ALERTS and SAFETY_TIPS from js/data.js.
// Practises: objects, arrays, functions, loops, conditionals,
// map(), forEach(), filter(), DOM manipulation and events.
// =============================================================

// Severity levels from most to least serious (used for sorting and colours).
const SEVERITY_ORDER = ["Extreme", "Severe", "Moderate", "Minor"];

// ---------- Small helpers ----------

// Create an element with a class and text. Using textContent (not
// innerHTML) means text from the data can never inject HTML.
function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
}

// "Sat 21 Dec, 14:00"
function formatDate(isoString) {
    return new Date(isoString).toLocaleString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
    });
}

// "in 5 hours", "in 2 days", "in 30 minutes"
function timeUntil(isoString) {
    const minutes = Math.round((new Date(isoString) - Date.now()) / 60000);
    if (minutes < 60) return `in ${minutes} minute${minutes === 1 ? "" : "s"}`;
    const hours = Math.round(minutes / 60);
    if (hours < 48) return `in ${hours} hour${hours === 1 ? "" : "s"}`;
    const days = Math.round(hours / 24);
    return `in ${days} days`;
}

// ---------- Alert logic ----------

// An alert is active if it has not expired yet.
function isActive(alert) {
    return new Date(alert.expires) > new Date();
}

// Has the alert started yet, or is it coming later?
function hasStarted(alert) {
    return new Date(alert.start) <= new Date();
}

// Return only the alerts that match the search text and severity.
function filterAlerts(alerts, searchText, severity) {
    const search = searchText.trim().toLowerCase();

    return alerts.filter((alert) => {
        // 1. Hide expired alerts
        if (!isActive(alert)) return false;

        // 2. Severity filter ("all" shows everything)
        if (severity !== "all" && alert.severity !== severity) return false;

        // 3. Search: match an affected area or the event name
        if (search === "") return true;
        const areaMatch = alert.areas.some((area) => area.toLowerCase().includes(search));
        const eventMatch = alert.event.toLowerCase().includes(search);
        return areaMatch || eventMatch;
    });
}

// Most serious first, then the one expiring soonest.
function sortAlerts(alerts) {
    return [...alerts].sort((a, b) => {
        const bySeverity = SEVERITY_ORDER.indexOf(a.severity) - SEVERITY_ORDER.indexOf(b.severity);
        if (bySeverity !== 0) return bySeverity;
        return new Date(a.expires) - new Date(b.expires);
    });
}

// ---------- Rendering alerts ----------

// Build one alert card from one alert object.
function createAlertCard(alert) {
    const card = createEl("article", `alert-card severity-${alert.severity.toLowerCase()}`);

    // Header: severity badge + event type
    const top = createEl("div", "alert-top");
    top.appendChild(createEl("span", "severity-badge", alert.severity));
    top.appendChild(createEl("span", "alert-event", alert.event));
    if (!hasStarted(alert)) {
        top.appendChild(createEl("span", "upcoming-badge", "Upcoming"));
    }
    card.appendChild(top);

    // Headline
    card.appendChild(createEl("h3", "alert-headline", alert.headline));

    // Details list: areas, start, expiry
    const details = createEl("dl", "alert-details");
    const rows = [
        ["Affected areas", alert.areas.join(", ")],
        ["Starts", formatDate(alert.start)],
        ["Expires", `${formatDate(alert.expires)} (${timeUntil(alert.expires)})`],
    ];
    // Loop over the rows with a classic for...of loop
    for (const [label, value] of rows) {
        details.appendChild(createEl("dt", "", label));
        details.appendChild(createEl("dd", "", value));
    }
    card.appendChild(details);

    // Description and safety instruction
    card.appendChild(createEl("p", "alert-description", alert.description));

    const instruction = createEl("p", "alert-instruction");
    instruction.appendChild(createEl("strong", "", "What to do: "));
    instruction.appendChild(document.createTextNode(alert.instruction));
    card.appendChild(instruction);

    return card;
}

// Show the alerts (or a "no alerts" message) on the page.
function renderAlerts(alerts) {
    const list = document.getElementById("alerts-list");
    const summary = document.getElementById("alerts-summary");
    list.innerHTML = ""; // clear old cards

    // Check whether any alerts exist
    if (alerts.length === 0) {
        const searchText = document.getElementById("area-search").value.trim();
        const message = searchText
            ? `No active alerts for “${searchText}”. Stay alert and check again later.`
            : "There are no active weather alerts right now. Stay alert and check again later.";
        list.appendChild(createEl("p", "no-alerts", `✅ ${message}`));
        summary.textContent = "0 active alerts";
        return;
    }

    summary.textContent = `${alerts.length} active alert${alerts.length === 1 ? "" : "s"}`;

    // map() turns each alert object into a card element,
    // forEach() adds each card to the page.
    const cards = alerts.map(createAlertCard);
    cards.forEach((card) => list.appendChild(card));
}

// Read the filter inputs and redraw the alerts.
function updateAlerts() {
    const searchText = document.getElementById("area-search").value;
    const severity = document.getElementById("severity-filter").value;
    const visible = sortAlerts(filterAlerts(ALERTS, searchText, severity));
    renderAlerts(visible);
}

// ---------- Safety tips ----------

function createTipList(heading, items) {
    const block = createEl("div", "tip-block");
    block.appendChild(createEl("h4", "", heading));
    const ul = createEl("ul");
    items.forEach((item) => ul.appendChild(createEl("li", "", item)));
    block.appendChild(ul);
    return block;
}

function showSafetyTip(tipId) {
    // Find the tip object with this id
    const tip = SAFETY_TIPS.find((t) => t.id === tipId);
    if (!tip) return;

    // Highlight the selected tab
    document.querySelectorAll(".tip-tab").forEach((tab) => {
        const selected = tab.dataset.tip === tipId;
        tab.classList.toggle("active", selected);
        tab.setAttribute("aria-selected", String(selected));
    });

    // Fill the panel
    const panel = document.getElementById("tip-panel");
    panel.innerHTML = "";
    panel.appendChild(createEl("h3", "", `${tip.icon} ${tip.title}`));

    const columns = createEl("div", "tip-columns");
    columns.appendChild(createTipList("Before", tip.before));
    columns.appendChild(createTipList("During", tip.during));
    columns.appendChild(createTipList("After", tip.after));
    panel.appendChild(columns);

    const sources = createEl("p", "tip-sources", "Sources: ");
    tip.sources.forEach((source, index) => {
        const link = createEl("a", "", source.name);
        link.href = source.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        sources.appendChild(link);
        if (index < tip.sources.length - 1) sources.appendChild(document.createTextNode(" · "));
    });
    panel.appendChild(sources);
}

function renderSafetyTabs() {
    const tabs = document.getElementById("tip-tabs");
    SAFETY_TIPS.forEach((tip) => {
        const button = createEl("button", "tip-tab", `${tip.icon} ${tip.title}`);
        button.type = "button";
        button.setAttribute("role", "tab");
        button.dataset.tip = tip.id;
        // Event handling: show this hazard's tips when clicked
        button.addEventListener("click", () => showSafetyTip(tip.id));
        tabs.appendChild(button);
    });
    showSafetyTip(SAFETY_TIPS[0].id); // show the first one by default
}

// ---------- Start the app ----------

document.addEventListener("DOMContentLoaded", () => {
    // Footer year
    document.getElementById("year").textContent = new Date().getFullYear();

    // Alerts + filters
    document.getElementById("area-search").addEventListener("input", updateAlerts);
    document.getElementById("severity-filter").addEventListener("change", updateAlerts);
    document.getElementById("search-form").addEventListener("submit", (event) => {
        event.preventDefault(); // don't reload the page
        updateAlerts();
    });
    updateAlerts();

    // Safety tips
    renderSafetyTabs();
});
