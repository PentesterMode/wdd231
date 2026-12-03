const menuBtn =document.querySelector("#menu-button");
const primaryNav =document.querySelector("#primary-nav");

menuBtn.addEventListener("click",() => {
    primaryNav.classList.toggle("open");
});


const VISIT_KEY = "harareChamberLastVisit";
const MS_PER_DAY = 1000 * 60 * 60 * 24;

function displayVisitMessage() {
    const messageEl = document.querySelector("#visit-message");
    if (!messageEl) return;

    const now = Date.now();
    const lastVisitRaw = localStorage.getItem(VISIT_KEY);

    if (!lastVisitRaw) {
        messageEl.textContent = "Welcome! Let us know if you have any questions.";
    }else {
        const lastVisit = Number(lastVisitRaw);
        const elapsedMs = now - lastVisit;

        if (elapsedMs < MS_PER_DAY) {
            messageEl.textContent = "Back so soon! Awesome!"; 
        } else {
            const daysAgo = Math.floor(elapsedMs / MS_PER_DAY);
            const dayWord = daysAgo === 1 ? "day" : "days";
            messageEl.textContent = `You last visited ${daysAgo} ${dayWord} ago.`;
        }
    }
    localStorage.setItem(VISIT_KEY, String(now));
}

function createCard(item, index) {
    const card = document.createElement("article");
    card.className = `discover-card card-${index + 1}`;

    const title = document.createElement("h2");
    title.textContent = item.name;

    const figure = document.createElement("figure");
    const img =document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.width = 300;
    img.height = 200;
    if(index >= 2) {
        img.loading = "lazy";
    }
    figure.appendChild(img);


    const address = document.createElement("address");
    address.textContent = item.address;

    const description = document.createElement("p");
    description.textContent = item.description;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "learn-more-btn";
    button.textContent = "learn more";

    card.append(title, figure, address, description, button);
    return card;


}
async function initDiscoverPage() {
    displayVisitMessage();

    const container = document.querySelector("#discover-cards");
    if (!container) return;

    try {
        const response = await fetch("data/discover.json");
        if (!response.ok) {
            throw new Error(`HTTP error ${ response.status}`);
        }
        const items = await response.json();
        const fragment = document.createDocumentFragment();

        items.forEach((item, index) => {
            fragment.appendChild(createCard(item, index));
        });

        container.innerHTML = "";
        container.appendChild(fragment);

    } catch (error) {
        console.error("Failed to loas discovered.json:", error);
        container.innerHTML = "<p>Unable to load local highlights right now</p>";
    }
}
document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#last-modified").textContent = `Last Modified: ${document.lastModified}`;

initDiscoverPage();