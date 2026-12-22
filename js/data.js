// =============================================================
// Data for the Extreme Weather Alert app
// -------------------------------------------------------------
// ALERTS: sample alert data. Each alert is an OBJECT, and all the
// alerts together are an ARRAY. The field names follow the common
// CAP (Common Alerting Protocol) style that real weather services
// use, so this sample data can later be swapped for a real API.
//
// SAFETY_TIPS: practical advice per hazard, summarised from public
// guidance by the US National Weather Service, Ready.gov and the
// UK Met Office (links are listed under each hazard).
// =============================================================

// Helper: make a date that is `hours` from now (negative = in the past).
// This keeps the sample alerts "active" whenever you open the page.
function hoursFromNow(hours) {
    return new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
}

const ALERTS = [
    {
        id: "alert-001",
        headline: "Flood Warning for the Shabelle River",
        event: "Flood",
        severity: "Severe",
        areas: ["Beledweyne", "Jowhar", "Balcad"],
        start: hoursFromNow(-6),
        expires: hoursFromNow(30),
        description:
            "Heavy rain upstream has raised the Shabelle River. Flooding of low-lying farms, roads and homes near the riverbank is expected.",
        instruction:
            "Move people, livestock and valuables to higher ground now. Do not walk, swim or drive through flood water.",
    },
    {
        id: "alert-002",
        headline: "Extreme Heat Warning",
        event: "Extreme Heat",
        severity: "Extreme",
        areas: ["Berbera", "Bosaso"],
        start: hoursFromNow(-2),
        expires: hoursFromNow(48),
        description:
            "Daytime temperatures of 44–46°C are expected, with very little cooling at night.",
        instruction:
            "Stay out of the sun between 11:00 and 16:00, drink water often, and check on older people, young children and anyone who is unwell.",
    },
    {
        id: "alert-003",
        headline: "Thunderstorm Watch",
        event: "Storm",
        severity: "Moderate",
        areas: ["Mogadishu", "Afgooye"],
        start: hoursFromNow(1),
        expires: hoursFromNow(12),
        description:
            "Thunderstorms with lightning, heavy downpours and local flash flooding are possible this evening.",
        instruction:
            "Go indoors when you hear thunder. Avoid open ground, tall trees and metal fences.",
    },
    {
        id: "alert-004",
        headline: "Strong Wind Advisory",
        event: "Strong Winds",
        severity: "Minor",
        areas: ["Hargeisa", "Burao"],
        start: hoursFromNow(-1),
        expires: hoursFromNow(8),
        description:
            "Gusts of 50–60 km/h are expected, with blowing dust reducing visibility on roads.",
        instruction:
            "Secure loose roofing sheets and objects outside. Drive slowly and use headlights in dust.",
    },
    {
        id: "alert-005",
        headline: "Heavy Rain Warning (ended)",
        event: "Heavy Rain",
        severity: "Moderate",
        areas: ["Kismayo"],
        start: hoursFromNow(-30),
        expires: hoursFromNow(-4), // already expired: the app should hide it
        description: "Heavy rain caused local flooding in low-lying streets.",
        instruction: "Take care on damaged roads.",
    },
];

const SAFETY_TIPS = [
    {
        id: "storms",
        title: "Storms",
        icon: "⛈️",
        before: [
            "Check the forecast and warnings before you travel.",
            "Charge your phone and keep a torch, batteries and a radio ready.",
            "Bring in or tie down loose objects outside.",
        ],
        during: [
            "Stay indoors and away from windows. “When thunder roars, go indoors.”",
            "Do not shelter under trees, and keep away from metal fences and poles.",
            "Unplug electrical devices and avoid using landline phones.",
            "If you are outside with no shelter, crouch low on the ground, away from water.",
        ],
        after: [
            "Wait 30 minutes after the last thunder before going outside.",
            "Keep away from fallen power lines and report them.",
        ],
        sources: [
            { name: "US National Weather Service – Lightning safety", url: "https://www.weather.gov/safety/lightning" },
            { name: "Ready.gov – Thunderstorms & lightning", url: "https://www.ready.gov/thunderstorms-lightning" },
        ],
    },
    {
        id: "flooding",
        title: "Heavy rain & flooding",
        icon: "🌊",
        before: [
            "Know if your home is in a flood-risk area and plan a route to higher ground.",
            "Keep important documents, medicine and drinking water in a waterproof bag.",
            "Move valuables, food stores and livestock to higher places.",
        ],
        during: [
            "Never walk, swim or drive through flood water. 15 cm of moving water can knock you over, and 30 cm can float a car.",
            "Move to higher ground immediately if told to, or if water is rising.",
            "Switch off electricity and gas if it is safe to do so.",
            "Keep children away from flood water and drains.",
        ],
        after: [
            "Do not drink flood water or tap water until it is declared safe; boil or treat water.",
            "Wash hands after touching flood water — it can carry sewage and disease.",
            "Watch for damaged roads, bridges and buildings.",
        ],
        sources: [
            { name: "US National Weather Service – Flood safety", url: "https://www.weather.gov/safety/flood" },
            { name: "Ready.gov – Floods", url: "https://www.ready.gov/floods" },
        ],
    },
    {
        id: "winds",
        title: "Strong winds",
        icon: "💨",
        before: [
            "Secure roofing sheets, doors, windows and anything that could blow away.",
            "Trim weak tree branches near your home.",
        ],
        during: [
            "Stay indoors and away from windows.",
            "Avoid walking or parking near trees, walls and buildings with loose parts.",
            "Drive slowly; take extra care with high-sided vehicles and in blowing dust.",
            "Keep away from the coast and large waves.",
        ],
        after: [
            "Check for damage, but stay away from fallen power lines.",
            "Report damaged roads and blocked routes to local authorities.",
        ],
        sources: [
            { name: "UK Met Office – Warnings and advice", url: "https://www.metoffice.gov.uk/weather/warnings-and-advice" },
            { name: "US National Weather Service – Wind safety", url: "https://www.weather.gov/safety/wind" },
        ],
    },
    {
        id: "heat",
        title: "Extreme heat",
        icon: "🌡️",
        before: [
            "Store enough drinking water for everyone, including animals.",
            "Plan to do outdoor work early in the morning or in the evening.",
        ],
        during: [
            "Drink water regularly, even if you are not thirsty. Avoid alcohol and very sugary drinks.",
            "Stay in the shade or indoors between 11:00 and 16:00.",
            "Wear light, loose clothing and a hat.",
            "Never leave children or animals in a parked car.",
            "Check on older people, babies and anyone who is ill.",
        ],
        after: [
            "Know the signs of heatstroke: very high body temperature, confusion, fainting, or hot dry skin. Call for medical help and cool the person down immediately.",
        ],
        sources: [
            { name: "Ready.gov – Extreme heat", url: "https://www.ready.gov/heat" },
            { name: "US National Weather Service – Heat safety", url: "https://www.weather.gov/safety/heat" },
        ],
    },
    {
        id: "snow",
        title: "Snow & ice",
        icon: "❄️",
        before: [
            "Keep warm clothes, blankets, food and water at home and in the car.",
            "Protect water pipes from freezing.",
        ],
        during: [
            "Only travel if you have to; tell someone your route.",
            "Walk carefully on icy paths and wear shoes with good grip.",
            "Wear several thin layers, a hat and gloves.",
            "Never use a barbecue or generator indoors — it can cause carbon monoxide poisoning.",
        ],
        after: [
            "Clear snow and ice from paths using salt or sand.",
            "Check on neighbours who may need help with heating or food.",
        ],
        sources: [
            { name: "US National Weather Service – Winter safety", url: "https://www.weather.gov/safety/winter" },
            { name: "Ready.gov – Winter weather", url: "https://www.ready.gov/winter-weather" },
        ],
    },
];
