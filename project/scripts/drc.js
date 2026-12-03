
//Mobile Menu
const menuButton = document.querySelector('#menu');
const navigation = document.querySelector('.navigation');

if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle("open");
        menuButton.classList.toggle("open", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });
}

//The array for interests
const interests = [
    {
        id: "i001",
        name: "Cities and travel"
    },
    {
        id: "i002",
        name: "Languages"
    },
    {
        id: "i003",
        name: "Food and music"
    },
    {
        id: "i004",
        name: "Nature and Wildlife"
    }
];

const interestSelect = document.querySelector("#interest");

//Interest Dropdown Value & Feedback Form Submit
if (interestSelect) {
    interests.forEach((interest) => {
        const option = document.createElement("option");
        option.value = interest.id;
        option.textContent = interest.name;
        interestSelect.appendChild(option);
    });
}
const feedbackForm = document.querySelector("#feedback-form");
const formMessage = document.querySelector("#form-message");

if (feedbackForm && formMessage) {
    feedbackForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const nameInput = document.querySelector("#visitor-name");
        const visitorName = nameInput ? nameInput.value.trim() : "";
        const selectedTopic = interestSelect && interestSelect.selectedIndex > 0
            ? interestSelect.options[interestSelect.selectedIndex].textContent
            : "this topic";
        //local storage
        const savedSuggestions = JSON.parse(localStorage.getItem("drc-suggestions")) || [];
        savedSuggestions.push({ name: visitorName, topic: selectedTopic, date: new Date().toLocaleDateString() });
        localStorage.setItem("drc-suggestions", JSON.stringify(savedSuggestions));

        formMessage.textContent = `Thanks, ${visitorName || "friend"}! We noted your interest in ${selectedTopic}.`;
        feedbackForm.reset();
    });
}


// Display the current year in the footer
document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#last-modified").textContent = document.lastModified;

//all about the cities page

const cities = [
    {
        name: "Kinshasa",
        province: "Kinshasa Province",
        region: "West",
        highlight: "Capital city",
        description: "Capital and largest city along the Congo River, known for music, art, and energy.",
        population: "~17.5M people",
        image: "images/congo.webp",
        alt: "Kinshasa skyline along the banks of the Congo River"
    },
    {
        name: "Matadi",
        province: "Kongo Central Province",
        region: "West",
        highlight: "River port",
        description: "The DRC's chief seaport on the lower Congo River and home to the landmark Matadi suspension bridge.",
        population: "~420K people",
        image: "images/matadi.webp",
        alt: "Matadi Bridge spanning the Congo River"
    },
    {
        name: "Mbandaka",
        province: "Équateur Province",
        region: "West",
        highlight: "Equatorial port",
        description: "Equatorial river port at the confluence of the Congo and Ruki rivers, gateway to the Cuvette Centrale.",
        population: "~1.2M people",
        image: "images/mbandaka.webp",
        alt: "Congo River waterfront and equatorial forest in Mbandaka"
    },
    {
        name: "Kikwit",
        province: "Kwilu Province",
        region: "West",
        highlight: "River hub",
        description: "Major southwestern river port on the Kwilu River, celebrated for traditional Bapende masquerade arts.",
        population: "~550K people",
        image: "images/kikwit.webp",
        alt: "Kwilu River and green hills surrounding Kikwit"
    },
    {
        name: "Lubumbashi",
        province: "Haut-Katanga Province",
        region: "South",
        highlight: "Copperbelt",
        description: "Major industrial center and the second-largest city in the DRC, known for mining and steel production.",
        population: "~2.6M people",
        image: "images/lubumbashi.webp",
        alt: "Industrial mining headframe and smelter structures in Lubumbashi"
    },
    {
        name: "Kolwezi",
        province: "Lualaba Province",
        region: "South",
        highlight: "Mining region",
        description: "One of the world's premier copper and cobalt mining centers, driving southern industrial growth.",
        population: "~600K people",
        image: "images/kolwezi.webp",
        alt: "Open-pit copper and cobalt mining landscape in Kolwezi"
    },
    {
        name: "Likasi",
        province: "Haut-Katanga Province",
        region: "South",
        highlight: "Metallurgy hub",
        description: "Industrial metallurgy hub nestled in the Mitumba hills between Lubumbashi and Kolwezi.",
        population: "~550K people",
        image: "images/likasi.webp",
        alt: "Highland town and mineral processing facilities in Likasi"
    },
    {
        name: "Goma",
        province: "North Kivu Province",
        region: "East",
        highlight: "Lake Kivu",
        description: "Located on the shores of Lake Kivu, Goma is known for its proximity to volcanic landscapes and natural beauty.",
        population: "~1.2M people",
        image: "images/goma.webp",
        alt: "City of Goma with Mount Nyiragongo rising in the background"
    },
    {
        name: "Bukavu",
        province: "South Kivu Province",
        region: "East",
        highlight: "Lake Kivu",
        description: "Scenic lakeside city built across green peninsulas at the southern tip of Lake Kivu near Kahuzi-Biega.",
        population: "~1.2M people",
        image: "images/bukavu.webp",
        alt: "Peninsulas of Bukavu stretching into Lake Kivu"
    },
    {
        name: "Butembo",
        province: "North Kivu Province",
        region: "East",
        highlight: "Highland trade",
        description: "Dynamic highland commercial center famous for entrepreneurship, agriculture, and cross-border trade.",
        population: "~850K people",
        image: "images/butembo.webp",
        alt: "Rolling hills and bustling market streets of Butembo"
    },
    {
        name: "Bunia",
        province: "Ituri Province",
        region: "East",
        highlight: "Albertine Rift",
        description: "Plateau trading hub overlooking the Albertine Rift valley just west of Lake Albert.",
        population: "~750K people",
        image: "images/bunia.webp",
        alt: "Highland plateau and city view of Bunia near Lake Albert"
    },
    {
        name: "Kisangani",
        province: "Tshopo Province",
        region: "Center",
        highlight: "Congo River",
        description: "Situated along the Congo River, Kisangani is a key commercial hub and gateway to the central rainforest.",
        population: "~1.4M people",
        image: "images/kisangani.webp",
        alt: "Wide stretch of the Congo River surrounded by lush rainforest near Kisangani"
    },
    {
        name: "Mbuji-Mayi",
        province: "Kasaï-Oriental Province",
        region: "Center",
        highlight: "Diamond hub",
        description: "Historic center of the DRC's diamond mining industry and the cultural heartland of the Luba people.",
        population: "~2.9M people",
        image: "images/mbuji-mayi.webp",
        alt: "Aerial view of Mbuji-Mayi in Kasaï-Oriental"
    },
    {
        name: "Kananga",
        province: "Kasaï-Central Province",
        region: "Center",
        highlight: "Central crossroads",
        description: "Important railway crossroads and agricultural market hub linking central provinces with Katanga.",
        population: "~1.6M people",
        image: "images/kananga.webp",
        alt: "Tree-lined avenues and cityscape of Kananga"
    }
];

function renderCities(region = "All") {
    const cityGrid = document.querySelector("#city-grid");
    const cityCount = document.querySelector("#city-count");
    if (!cityGrid || !cityCount) return;

    const visibleCities = region === "All"
        ? cities
        : cities.filter((city) => city.region === region);

    cityGrid.innerHTML = visibleCities.map((city, index) => `
    <article class="city-card">
      <img src="${city.image}" alt="${city.alt}" width="600" height="450"${index > 1 ? ' loading="lazy"' : ""}>
      <div class="city-card-body">
        <span class="card-kicker">${city.region.toUpperCase()} · ${city.highlight}</span>
        <h3>${city.name}</h3>
        <p class="city-province">${city.province}</p>
        <p>${city.description}</p>
        <span class="city-population">${city.population}</span>
      </div>
    </article>
  `).join("");

    const label = visibleCities.length === 1 ? "city" : "cities";
    cityCount.textContent = region === "All"
        ? `Showing all ${visibleCities.length} ${label}`
        : `Showing ${visibleCities.length} ${label} in ${region}`;
}
const filterButtons = document.querySelectorAll(".filter-button");
if (filterButtons.length) {
    const saveRegion = localStorage.getItem("drc-selected-region") || "All";

    filterButtons.forEach((btn) => {
        const isActive = btn.dataset.region === saveRegion;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
    });

    renderCities(saveRegion);

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedRegion = button.dataset.region;
            localStorage.setItem("drc-selected-region", selectedRegion);

            filterButtons.forEach((btn) => {
                const isActive = btn === button;
                btn.classList.toggle("active", isActive);
                btn.setAttribute("aria-pressed", String(isActive));
            });
            renderCities(selectedRegion);
        });

    });
}
