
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
        alt: "Kinshasa and the Congo River"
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
        alt: "Market scene in Mbandaka near the Congo River"
    },
    {
        name: "Kikwit",
        province: "Kwilu Province",
        region: "West",
        highlight: "River hub",
        description: "Major southwestern river port on the Kwilu River, celebrated for traditional Bapende masquerade arts.",
        population: "~550K people",
        image: "images/kikwit.webp",
        alt: "Street in central Kikwit"
    },
    {
        name: "Lubumbashi",
        province: "Haut-Katanga Province",
        region: "South",
        highlight: "Copperbelt",
        description: "Major industrial center and the second-largest city in the DRC, known for mining and steel production.",
        population: "~2.6M people",
        image: "images/lubumbashi.webp",
        alt: "Copper smelter in Lubumbashi"
    },
    {
        name: "Kolwezi",
        province: "Lualaba Province",
        region: "South",
        highlight: "Mining region",
        description: "One of the world's premier copper and cobalt mining centers, driving southern industrial growth.",
        population: "~600K people",
        image: "images/kolwezi.webp",
        alt: "Open-pit copper and cobalt mine near Kolwezi"
    },
    {
        name: "Likasi",
        province: "Haut-Katanga Province",
        region: "South",
        highlight: "Metallurgy hub",
        description: "Industrial metallurgy hub nestled in the Mitumba hills between Lubumbashi and Kolwezi.",
        population: "~550K people",
        image: "images/likasi.webp",
        alt: "Copper processing racks at the Shituru refinery near Likasi"
    },
    {
        name: "Goma",
        province: "North Kivu Province",
        region: "East",
        highlight: "Lake Kivu",
        description: "Located on the shores of Lake Kivu, Goma is known for its proximity to volcanic landscapes and natural beauty.",
        population: "~1.2M people",
        image: "images/goma.webp",
        alt: "Goma city beside Lake Kivu"
    },
    {
        name: "Bukavu",
        province: "South Kivu Province",
        region: "East",
        highlight: "Lake Kivu",
        description: "Scenic lakeside city built across green peninsulas at the southern tip of Lake Kivu near Kahuzi-Biega.",
        population: "~1.2M people",
        image: "images/bukavu.webp",
        alt: "City view in Bukavu, South Kivu"
    },
    {
        name: "Butembo",
        province: "North Kivu Province",
        region: "East",
        highlight: "Highland trade",
        description: "Dynamic highland commercial center famous for entrepreneurship, agriculture, and cross-border trade.",
        population: "~850K people",
        image: "images/butembo.webp",
        alt: "Town view in Butembo"
    },
    {
        name: "Bunia",
        province: "Ituri Province",
        region: "East",
        highlight: "Albertine Rift",
        description: "Plateau trading hub overlooking the Albertine Rift valley just west of Lake Albert.",
        population: "~750K people",
        image: "images/bunia.webp",
        alt: "Avenue in Bunia"
    },
    {
        name: "Kisangani",
        province: "Tshopo Province",
        region: "Center",
        highlight: "Congo River",
        description: "Situated along the Congo River, Kisangani is a key commercial hub and gateway to the central rainforest.",
        population: "~1.4M people",
        image: "images/kisangani.webp",
        alt: "City view of Kisangani"
    },
    {
        name: "Mbuji-Mayi",
        province: "Kasaï-Oriental Province",
        region: "Center",
        highlight: "Diamond hub",
        description: "Historic center of the DRC's diamond mining industry and the cultural heartland of the Luba people.",
        population: "~2.9M people",
        image: "images/mbuji-mayi.webp",
        alt: "City view in Mbuji-Mayi"
    },
    {
        name: "Kananga",
        province: "Kasaï-Central Province",
        region: "Center",
        highlight: "Central crossroads",
        description: "Important railway crossroads and agricultural market hub linking central provinces with Katanga.",
        population: "~1.6M people",
        image: "images/kananga.webp",
        alt: "Aerial view of Kananga"
    },
    {
        name: "Boma",
        province: "Kongo Central Province",
        region: "West",
        highlight: "Historic port",
        description: "Historic port city near the mouth of the Congo River with notable colonial-era buildings.",
        population: "~330K people",
        image: "images/boma.webp",
        alt: "Buildings in Boma city centre"
    },
    {
        name: "Bandundu",
        province: "Kwilu Province",
        region: "West",
        highlight: "Provincial capital",
        description: "Provincial capital near the Kwilu and Kwango river systems.",
        population: "~230K people",
        image: "images/bandundu.webp",
        alt: "Aerial view of Bandundu city centre"
    },
    {
        name: "Kindu",
        province: "Maniema Province",
        region: "Center",
        highlight: "River port",
        description: "River port and provincial capital on the Lualaba River.",
        population: "~300K people",
        image: "images/kindu.webp",
        alt: "Port in Kindu"
    },
    {
        name: "Kalemie",
        province: "Tanganyika Province",
        region: "East",
        highlight: "Lake Tanganyika",
        description: "Lakeside port on Lake Tanganyika with links to communities around the lake.",
        population: "~120K people",
        image: "images/kalemie.webp",
        alt: "Boat arriving at Kalemie on Lake Tanganyika"
    },
    {
        name: "Uvira",
        province: "South Kivu Province",
        region: "East",
        highlight: "Lakeside trade",
        description: "City on the northern shore of Lake Tanganyika near the Burundi border.",
        population: "~710K people",
        image: "images/uvira.webp",
        alt: "City view in Uvira"
    },
    {
        name: "Beni",
        province: "North Kivu Province",
        region: "East",
        highlight: "Regional hub",
        description: "Commercial and administrative center in the northern part of North Kivu.",
        population: "~160K people",
        image: "images/beni.webp",
        alt: "Public square in Beni"
    },
    {
        name: "Gbadolite",
        province: "Nord-Ubangi Province",
        region: "North",
        highlight: "Northern city",
        description: "City in the northwest of the DRC and capital of Nord-Ubangi Province.",
        population: "~70K people",
        image: "images/gbadolite.webp",
        alt: "Aerial view of Gbadolite"
    },
    {
        name: "Kamina",
        province: "Haut-Lomami Province",
        region: "South",
        highlight: "Rail hub",
        description: "Haut-Lomami city known for its railway yards and regional connections.",
        population: "~230K people",
        image: "images/kamina.webp",
        alt: "Railway yards in Kamina"
    },
    {
        name: "Isiro",
        province: "Haut-Uele Province",
        region: "North",
        highlight: "Provincial capital",
        description: "Provincial capital and regional center in the northeast of the DRC.",
        population: "~300K people",
        image: "images/isiro.webp",
        alt: "Historic view of Isiro"
    },
    {
        name: "Lisala",
        province: "Mongala Province",
        region: "North",
        highlight: "River city",
        description: "Provincial capital of Mongala, located near the Congo River.",
        population: "~130K people",
        image: "images/lisala.webp",
        alt: "Sports ground in Lisala"
    },
    {
        name: "Kenge",
        province: "Kwango Province",
        region: "West",
        highlight: "Provincial capital",
        description: "Capital of Kwango Province in the southwest of the DRC.",
        population: "~70K people",
        image: "images/kenge.webp",
        alt: "Town view in Kenge"
    },
    {
        name: "Mbanza-Ngungu",
        province: "Kongo Central Province",
        region: "West",
        highlight: "Railway town",
        description: "Town along the Matadi-to-Kinshasa railway in Kongo Central.",
        population: "~160K people",
        image: "images/mbanza-ngungu.webp",
        alt: "Monument in Mbanza-Ngungu"
    },
    {
        name: "Manono",
        province: "Tanganyika Province",
        region: "East",
        highlight: "Mining heritage",
        description: "Town in Tanganyika Province with a history of mining and regional trade.",
        population: "~70K people",
        image: "images/manono.webp",
        alt: "Aerial view of Manono"
    },
    {
        name: "Shabunda",
        province: "South Kivu Province",
        region: "East",
        highlight: "River town",
        description: "Town in South Kivu beside the Ulindi River.",
        population: "~100K people",
        image: "images/shabunda.webp",
        alt: "Aerial view of Shabunda beside the Ulindi River"
    },
    {
        name: "Kitchanga",
        province: "North Kivu Province",
        region: "East",
        highlight: "Highland town",
        description: "Town in North Kivu surrounded by the highlands of Masisi.",
        population: "~70K people",
        image: "images/kitchanga.webp",
        alt: "Aerial view of Kitchanga"
    },
    {
        name: "Nioki",
        province: "Mai-Ndombe Province",
        region: "West",
        highlight: "River port",
        description: "Town in Mai-Ndombe Province with a port on the Fimi River system.",
        population: "~60K people",
        image: "images/nioki.webp",
        alt: "Aerial view of Nioki"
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
const filterButtons = document.querySelectorAll(".filter-row .filter-button");
const isCitiesPage = Boolean(
    document.querySelector('.filter-button[data-region="West"]')
);

if (isCitiesPage && filterButtons.length) {
    const validRegions = Array.from(
        filterButtons,
        (button) => button.dataset.region
    );

    const storedRegion = localStorage.getItem("drc-selected-region");
    const savedRegion = validRegions.includes(storedRegion)
        ? storedRegion
        : "All";

    localStorage.setItem("drc-selected-region", savedRegion);

    filterButtons.forEach((button) => {
        const isActive = button.dataset.region === savedRegion;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

    renderCities(savedRegion);

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedRegion = button.dataset.region;
            localStorage.setItem("drc-selected-region", selectedRegion);

            filterButtons.forEach((filterButton) => {
                const isActive = filterButton === button;
                filterButton.classList.toggle("active", isActive);
                filterButton.setAttribute("aria-pressed", String(isActive));
            });

            renderCities(selectedRegion);
        });
    });
}
// All about the explore page (10 items per category = 90 items)
const exploreItems = [
    // 1. National Parks of DRC (10)
    {
        title: "Virunga National Park",
        subtitle: "North Kivu · UNESCO World Heritage",
        category: "National Parks of DRC",
        description: "Africa's oldest national park, spanning forests, savannas, Lake Edward, and active volcanoes.",
        meta: "Protected Park",
        image: "images/virunga-park.webp",
        alt: "Virunga National Park volcanic and forest landscape"
    },
    {
        title: "Kahuzi-Biéga National Park",
        subtitle: "South Kivu · Mountain & Lowland Forest",
        category: "National Parks of DRC",
        description: "Famous for protecting eastern lowland (Grauer's) gorillas across montane and lowland habitats.",
        meta: "Protected Park",
        image: "images/kahuzi-biega.webp",
        alt: "Forested hills of Kahuzi-Biéga National Park"
    },
    {
        title: "Salonga National Park",
        subtitle: "Équateur, Mai-Ndombe & Tshuapa",
        category: "National Parks of DRC",
        description: "Vast equatorial rainforest park and vital habitat for wild bonobos and forest elephants.",
        meta: "Rainforest Park",
        image: "images/salonga-park.webp",
        alt: "Dense equatorial rainforest in Salonga National Park"
    },
    {
        title: "Garamba National Park",
        subtitle: "Haut-Uélé · Northern Savanna",
        category: "National Parks of DRC",
        description: "Northern savanna and riverine woodland park supporting large mammals and grassland birds.",
        meta: "Savanna Park",
        image: "images/garamba-park.webp",
        alt: "Open savanna grasslands of Garamba National Park"
    },
    {
        title: "Kundelungu National Park",
        subtitle: "Haut-Katanga · Highland Plateau",
        category: "National Parks of DRC",
        description: "High-altitude plateau park known for rolling grasslands, escarpments, and Lofoi Falls.",
        meta: "Plateau Park",
        image: "images/kundelungu-park.webp",
        alt: "Highland plateau scenery in Kundelungu National Park"
    },
    {
        title: "Lomami National Park",
        subtitle: "Maniema & Tshopo · Lomami Basin",
        category: "National Parks of DRC",
        description: "Forest and savanna park along the Lomami River safeguarding regional wildlife corridors.",
        meta: "River Basin Park",
        image: "images/lomami-park.webp",
        alt: "River and forest corridor in Lomami National Park"
    },
    {
        title: "Maiko National Park",
        subtitle: "North Kivu, Maniema & Tshopo",
        category: "National Parks of DRC",
        description: "Remote central-eastern forest park sheltering okapis, eastern chimpanzees, and rare birds.",
        meta: "Forest Sanctuary",
        image: "images/maiko-park.webp",
        alt: "Remote forest hills of Maiko National Park"
    },
    {
        title: "Mangroves National Park",
        subtitle: "Kongo Central · Atlantic Coast",
        category: "National Parks of DRC",
        description: "Coastal marine and mangrove park near Muanda protecting tidal creeks and estuarine life.",
        meta: "Coastal Park",
        image: "images/mangroves-park.webp",
        alt: "Coastal mangrove waterways in Mangroves National Park"
    },
    {
        title: "Bombo-Lumene Reserve",
        subtitle: "Kinshasa & Kwango · Plateau Reserve",
        category: "National Parks of DRC",
        description: "Protected gallery forest and savanna reserve east of Kinshasa along the Bombo and Lumene rivers.",
        meta: "Nature Reserve",
        image: "images/bombo-lumene.webp",
        alt: "River and savanna reserve at Bombo-Lumene"
    },

    // 2. The Congo Rainforest (10)
    {
        title: "Congo Basin Canopy",
        subtitle: "Central Africa · Tropical Forest",
        category: "The Congo Rainforest",
        description: "Towering tropical hardwoods and multi-layered canopies regulating regional rainfall and carbon.",
        meta: "Tropical Forest",
        image: "images/congo-canopy.webp",
        alt: "Dense tropical canopy of the Congo Basin rainforest"
    },
    {
        title: "Tshuapa Forest Block",
        subtitle: "Tshuapa Province · Equatorial Woods",
        category: "The Congo Rainforest",
        description: "Lush lowland forest supporting bonobo communities, forest monkeys, and diverse flora.",
        meta: "Lowland Forest",
        image: "images/tshuapa-forest.webp",
        alt: "Equatorial lowland woods in Tshuapa"
    },
    {
        title: "Ituri Forest",
        subtitle: "Ituri Province · Dense Rain Forest",
        category: "The Congo Rainforest",
        description: "Biologically rich forest along the Ituri and Epulu rivers known for okapis and forest birds.",
        meta: "Ituri Ecosystem",
        image: "images/ituri-forest.webp",
        alt: "Dense forest habitat in the Ituri region"
    },
    {
        title: "Mai-Ndombe Swamp Forests",
        subtitle: "Mai-Ndombe · Peat & Swamp Woods",
        category: "The Congo Rainforest",
        description: "Seasonally flooded forests and peatlands storing substantial carbon in central-western DRC.",
        meta: "Swamp Forest",
        image: "images/mai-ndombe-swamp.webp",
        alt: "Flooded swamp forest in Mai-Ndombe"
    },
    {
        title: "Mayombe Forest",
        subtitle: "Kongo Central · Coastal Hills",
        category: "The Congo Rainforest",
        description: "Hilly forest zone between the Atlantic coast and lower Congo River with rich plant diversity.",
        meta: "Hill Forest",
        image: "images/mayombe-forest.webp",
        alt: "Forested hills of the Mayombe region"
    },
    {
        title: "Montane Cloud Forests",
        subtitle: "Albertine Rift · High Elevation",
        category: "The Congo Rainforest",
        description: "Misty mountain forests draped in mosses and ferns along the eastern rift slopes.",
        meta: "Montane Forest",
        image: "images/cloud-forest.webp",
        alt: "Misty montane cloud forest along the Albertine Rift"
    },
    {
        title: "Swamp & Gallery Forests",
        subtitle: "River Valleys · Riparian Woods",
        category: "The Congo Rainforest",
        description: "Forest corridors lining rivers and wetlands that connect wildlife habitats across regions.",
        meta: "Riparian Forest",
        image: "images/gallery-forest.webp",
        alt: "Gallery forest bordering a river valley"
    },
    {
        title: "Cuvette Centrale Wetlands",
        subtitle: "Central Basin · Flooded Forests",
        category: "The Congo Rainforest",
        description: "Low-lying central basin where rivers meander through dense flooded woodlands.",
        meta: "Basin Wetlands",
        image: "images/cuvette-centrale.webp",
        alt: "Meandering waterways and wetlands of the Cuvette Centrale"
    },
    {
        title: "Carbon Sink Role",
        subtitle: "Global Climate · Forest Storage",
        category: "The Congo Rainforest",
        description: "Vital global carbon reservoir helping stabilize weather patterns across Africa and beyond.",
        meta: "Climate Regulator",
        image: "images/rainforest-carbon.webp",
        alt: "Expansive green rainforest canopy storing carbon"
    },
    {
        title: "Medicinal & Forest Plants",
        subtitle: "Traditional Knowledge · Ethnobotany",
        category: "The Congo Rainforest",
        description: "Thousands of native plant species used for timber, food, craft fibers, and traditional remedies.",
        meta: "Plant Diversity",
        image: "images/forest-plants.webp",
        alt: "Native tropical ferns and forest undergrowth"
    },

    // 3. Rivers and Waterfalls (10)
    {
        title: "The Congo River",
        subtitle: "National Lifeline · 4,700 km System",
        category: "Rivers and Waterfalls",
        description: "Africa's second-longest river, linking provinces through transport, fishing, and trade.",
        meta: "Major River",
        image: "images/congo-river.webp",
        alt: "Broad waters of the Congo River"
    },
    {
        title: "Livingstone Falls",
        subtitle: "Kongo Central · Cataract Rapids",
        category: "Rivers and Waterfalls",
        description: "Dramatic series of rapids and falls where the lower Congo plunges through rocky gorges.",
        meta: "River Rapids",
        image: "images/livingstone-falls.webp",
        alt: "Rushing rapids at Livingstone Falls"
    },
    {
        title: "Inga Falls & Rapids",
        subtitle: "Kongo Central · Hydroelectric Site",
        category: "Rivers and Waterfalls",
        description: "Powerful bend and rapids on the lower Congo River with major hydroelectric potential.",
        meta: "Hydro Power Site",
        image: "images/inga-falls.webp",
        alt: "Powerful rapids at Inga Falls on the Congo River"
    },
    {
        title: "Boyoma Falls",
        subtitle: "Tshopo · Kisangani Cataracts",
        category: "Rivers and Waterfalls",
        description: "Seven-cataract stretch of the upper Lualaba-Congo near Kisangani alongside fishing traditions.",
        meta: "River Cataracts",
        image: "images/boyoma-falls.webp",
        alt: "Cataracts and fishing scaffolds at Boyoma Falls"
    },
    {
        title: "Lofoi Falls",
        subtitle: "Haut-Katanga · Kundelungu Park",
        category: "Rivers and Waterfalls",
        description: "Towering waterfall on the Lufira River dropping over 300 meters into a forested gorge.",
        meta: "High Waterfall",
        image: "images/lofoi-falls.webp",
        alt: "Lofoi Falls plunging into a forested gorge"
    },
    {
        title: "Kiubo Waterfalls",
        subtitle: "Haut-Katanga · Lufira River",
        category: "Rivers and Waterfalls",
        description: "Scenic cascade along the Lufira River surrounded by rocky cliffs and lush riverbanks.",
        meta: "River Cascade",
        image: "images/kiubo.webp",
        alt: "Cascading waters of Kiubo Waterfalls"
    },
    {
        title: "Zongo Waterfalls",
        subtitle: "Kongo Central · Inkisi River",
        category: "Rivers and Waterfalls",
        description: "Popular waterfall on the Inkisi River southwest of Kinshasa set among greenery.",
        meta: "Scenic Falls",
        image: "images/zongo-falls.webp",
        alt: "Zongo Waterfalls surrounded by lush greenery"
    },
    {
        title: "Kasai River",
        subtitle: "Kasaï & Bandundu · Major Tributary",
        category: "Rivers and Waterfalls",
        description: "Major southern tributary of the Congo River winding through plateaus, savannas, and forests.",
        meta: "Congo Tributary",
        image: "images/kasai-river.webp",
        alt: "Winding waters of the Kasai River"
    },
    {
        title: "Ubangi River",
        subtitle: "North & Northwest · Border River",
        category: "Rivers and Waterfalls",
        description: "Key northern tributary forming part of the DRC's northwestern border before joining the Congo.",
        meta: "Northern Tributary",
        image: "images/ubangi-river.webp",
        alt: "Wide channel of the Ubangi River"
    },
    {
        title: "Kwilu & Lualaba Rivers",
        subtitle: "Southwest & Upper Basin · Waterways",
        category: "Rivers and Waterfalls",
        description: "Essential regional rivers supporting local fishing, riverboats, and fertile river valleys.",
        meta: "Regional Rivers",
        image: "images/kwilu-lualaba.webp",
        alt: "Riverboats and banks along the Kwilu and Lualaba rivers"
    },

    // 4. Beautiful Lakes (10)
    {
        title: "Lake Kivu",
        subtitle: "North & South Kivu · Rift Lake",
        category: "Beautiful Lakes",
        description: "Highland rift lake framed by green hills and volcanoes, home to scenic shores and islands.",
        meta: "Rift Lake",
        image: "images/lake-kivu.webp",
        alt: "Scenic shoreline and hills of Lake Kivu"
    },
    {
        title: "Lake Tanganyika",
        subtitle: "South Kivu & Tanganyika · Deep Lake",
        category: "Beautiful Lakes",
        description: "One of the world's deepest and longest freshwater lakes, rich in endemic fish species.",
        meta: "Great Lake",
        image: "images/lake-tanganyika.webp",
        alt: "Clear waters and mountains along Lake Tanganyika"
    },
    {
        title: "Lake Albert",
        subtitle: "Ituri · Albertine Rift",
        category: "Beautiful Lakes",
        description: "Northernmost of the rift lakes along the eastern border, set below high escarpments.",
        meta: "Rift Lake",
        image: "images/lake-albert.webp",
        alt: "Escarpment overlooking Lake Albert"
    },
    {
        title: "Lake Edward",
        subtitle: "North Kivu · Virunga Park",
        category: "Beautiful Lakes",
        description: "Scenic lake inside Virunga National Park known for hippos, waterbirds, and fishing.",
        meta: "Park Lake",
        image: "images/lake-edward.webp",
        alt: "Shoreline of Lake Edward in Virunga"
    },
    {
        title: "Lake Mai-Ndombe",
        subtitle: "Mai-Ndombe · Forest Lake",
        category: "Beautiful Lakes",
        description: "Large inland lake surrounded by rainforests and wetlands in western-central DRC.",
        meta: "Inland Lake",
        image: "images/lake-mai-ndombe.webp",
        alt: "Forest-lined waters of Lake Mai-Ndombe"
    },
    {
        title: "Lake Tumba",
        subtitle: "Équateur · Shallow Basin Lake",
        category: "Beautiful Lakes",
        description: "Shallow freshwater lake linked by channels to the Congo River and surrounded by swamp forest.",
        meta: "Basin Lake",
        image: "images/lake-tumba.webp",
        alt: "Calm waters of Lake Tumba in Équateur"
    },
    {
        title: "Lake Upemba",
        subtitle: "Haut-Lomami · Wetland Lake",
        category: "Beautiful Lakes",
        description: "Shallow lake within Upemba's marshlands supporting diverse fish, birds, and aquatic plants.",
        meta: "Wetland Lake",
        image: "images/lake-upemba.webp",
        alt: "Marshlands and open water at Lake Upemba"
    },
    {
        title: "Lake Moero (Mweru)",
        subtitle: "Haut-Katanga · Southern Border",
        category: "Beautiful Lakes",
        description: "Freshwater lake along the southeastern border feeding the Luvua River basin.",
        meta: "Border Lake",
        image: "images/lake-moero.webp",
        alt: "Southern shoreline of Lake Moero"
    },
    {
        title: "Idjwi Island on Lake Kivu",
        subtitle: "South Kivu · Lake Island",
        category: "Beautiful Lakes",
        description: "Lush island in Lake Kivu known for terraced slopes, birdlife, and tranquil views.",
        meta: "Lake Island",
        image: "images/idjwi-island.webp",
        alt: "Green hills of Idjwi Island on Lake Kivu"
    },
    {
        title: "Tchegera Island",
        subtitle: "North Kivu · Volcanic Bay",
        category: "Beautiful Lakes",
        description: "Crescent-shaped volcanic island in northern Lake Kivu offering views toward Nyiragongo.",
        meta: "Volcanic Island",
        image: "images/tchegera-island.webp",
        alt: "Crescent shoreline of Tchegera Island"
    },

    // 5. Mountains and Volcanos (10)
    {
        title: "Mount Nyiragongo",
        subtitle: "North Kivu · Active Stratovolcano",
        category: "Mountains and Volcanos",
        description: "Prominent active volcano overlooking Goma, famous for its steep slopes and summit crater.",
        meta: "Active Volcano",
        image: "images/nyiragongo.webp",
        alt: "Summit silhouette of Mount Nyiragongo"
    },
    {
        title: "Mount Nyamuragira",
        subtitle: "North Kivu · Shield Volcano",
        category: "Mountains and Volcanos",
        description: "Active volcano in the Virunga chain shaping surrounding lava fields and highland forests.",
        meta: "Shield Volcano",
        image: "images/nyamuragira.webp",
        alt: "Lava slopes of Mount Nyamuragira"
    },
    {
        title: "Rwenzori Mountains",
        subtitle: "North Kivu · Albertine Rift",
        category: "Mountains and Volcanos",
        description: "Rugged equatorial mountain range with high alpine zones, glaciers, and distinct plant belts.",
        meta: "Alpine Range",
        image: "images/rwenzori.webp",
        alt: "High peaks of the Rwenzori Mountains"
    },
    {
        title: "Mount Mikeno",
        subtitle: "North Kivu · Virunga Peak",
        category: "Mountains and Volcanos",
        description: "Steep, forested Virunga volcano whose upper slopes shelter mountain gorillas.",
        meta: "Virunga Peak",
        image: "images/mount-mikeno.webp",
        alt: "Steep forested peak of Mount Mikeno"
    },
    {
        title: "Mount Kahuzi",
        subtitle: "South Kivu · Dormant Volcano",
        category: "Mountains and Volcanos",
        description: "High dormant volcano rising above Kahuzi-Biéga with bamboo and montane forests.",
        meta: "Dormant Volcano",
        image: "images/mount-kahuzi.webp",
        alt: "Forested ridge of Mount Kahuzi"
    },
    {
        title: "Mitumba Mountains",
        subtitle: "East & Southeast · Rift Highlands",
        category: "Mountains and Volcanos",
        description: "Mountain chain stretching along the western edge of the East African Rift valley.",
        meta: "Rift Mountains",
        image: "images/mitumba-mountains.webp",
        alt: "Ridges of the Mitumba Mountains"
    },
    {
        title: "Kundelungu Plateau",
        subtitle: "Haut-Katanga · Highland Escarpment",
        category: "Mountains and Volcanos",
        description: "Elevated savanna plateau dropping sharply toward surrounding valleys and waterfalls.",
        meta: "Highland Plateau",
        image: "images/kundelungu-plateau.webp",
        alt: "Escarpment edge of the Kundelungu Plateau"
    },
    {
        title: "Marungu Highlands",
        subtitle: "Tanganyika · Lakeside Highlands",
        category: "Mountains and Volcanos",
        description: "Elevated upland region rising above Lake Tanganyika with grasslands and forest patches.",
        meta: "Highland Range",
        image: "images/marungu-highlands.webp",
        alt: "Rolling uplands of the Marungu Highlands"
    },
    {
        title: "Blue Mountains (Mahagi)",
        subtitle: "Ituri · Western Rift Escarpment",
        category: "Mountains and Volcanos",
        description: "High escarpment overlooking Lake Albert with sweeping views and cooler highland air.",
        meta: "Escarpment",
        image: "images/blue-mountains.webp",
        alt: "Blue Mountains escarpment above Lake Albert"
    },
    {
        title: "Mount Hoyo",
        subtitle: "Ituri · Karst & Highland Peak",
        category: "Mountains and Volcanos",
        description: "Scenic peak and limestone cave area in Ituri known for waterfalls and forest trails.",
        meta: "Karst & Peak",
        image: "images/mount-hoyo.webp",
        alt: "Forested slopes of Mount Hoyo"
    },

    // 6. Wildlife and Biodiversity (10)
    {
        title: "Okapis",
        subtitle: "Forest Endemic · Giraffe Relative",
        category: "Wildlife and Biodiversity",
        description: "Striped forest mammal native to the DRC's dense rain forests, especially the Ituri region.",
        meta: "Endemic Mammal",
        image: "images/okapi.webp",
        alt: "Okapi standing in a forest clearing"
    },
    {
        title: "Bonobos",
        subtitle: "Congo Basin · Great Ape",
        category: "Wildlife and Biodiversity",
        description: "Great ape found wild only in the DRC, living in tropical forests south of the Congo River.",
        meta: "Endemic Primate",
        image: "images/bonobo.webp",
        alt: "Bonobo in the Congo Basin forest"
    },
    {
        title: "Mountain Gorillas",
        subtitle: "Virunga Massif · Afromontane Forest",
        category: "Wildlife and Biodiversity",
        description: "High-altitude gorillas inhabiting the steep volcanic slopes of the Virunga mountains.",
        meta: "Afromontane Wildlife",
        image: "images/mountain-gorilla.webp",
        alt: "Mountain gorilla in Virunga vegetation"
    },
    {
        title: "Eastern Lowland Gorillas",
        subtitle: "Grauer's Gorilla · Eastern Forests",
        category: "Wildlife and Biodiversity",
        description: "Largest living primate subspecies, native to eastern DRC forests such as Kahuzi-Biéga.",
        meta: "Rare Primate",
        image: "images/lowland-gorilla.webp",
        alt: "Eastern lowland gorilla in montane forest"
    },
    {
        title: "Forest Elephants",
        subtitle: "Congo Basin · Woodland Giants",
        category: "Wildlife and Biodiversity",
        description: "Smaller, straight-tusked elephants that shape forest clearings and disperse seeds.",
        meta: "Keystone Species",
        image: "images/forest-elephant.webp",
        alt: "African forest elephant in tropical woodland"
    },
    {
        title: "Congo Peafowl",
        subtitle: "Endemic Bird · Forest Floor",
        category: "Wildlife and Biodiversity",
        description: "Distinctive pheasant endemic to the DRC's lowland rainforests and a symbol of avian diversity.",
        meta: "Endemic Bird",
        image: "images/congo-peafowl.webp",
        alt: "Congo peafowl in rainforest undergrowth"
    },
    {
        title: "Chimpanzees & Monkeys",
        subtitle: "Forest & Savanna · Primates",
        category: "Wildlife and Biodiversity",
        description: "Diverse primate communities including eastern chimpanzees, golden monkeys, and colobus monkeys.",
        meta: "Primate Diversity",
        image: "images/chimpanzee.webp",
        alt: "Chimpanzee in eastern DRC forest"
    },
    {
        title: "River & Wetland Birds",
        subtitle: "Rivers, Lakes & Marshes · Avifauna",
        category: "Wildlife and Biodiversity",
        description: "Herons, kingfishers, eagles, and migratory waterbirds thriving along rivers and rift lakes.",
        meta: "Aquatic Birds",
        image: "images/wetland-birds.webp",
        alt: "Waterbirds along a Congolese wetland"
    },
    {
        title: "Freshwater Fish Diversity",
        subtitle: "Congo & Rift Lakes · Aquatic Life",
        category: "Wildlife and Biodiversity",
        description: "Remarkable variety of river and cichlid fish species supporting both ecosystems and fisheries.",
        meta: "Aquatic Biodiversity",
        image: "images/congo-fish.webp",
        alt: "Freshwater fish species from the Congo basin"
    },
    {
        title: "Savanna Ungulates & Predators",
        subtitle: "Garamba, Kundelungu & Upemba",
        category: "Wildlife and Biodiversity",
        description: "Antelopes, buffalos, giraffes, and savanna predators roaming open grasslands and woodlands.",
        meta: "Savanna Wildlife",
        image: "images/savanna-wildlife.webp",
        alt: "Savanna wildlife grazing in northern DRC"
    },

    // 7. Endangered Species and Conservation (10)
    {
        title: "Anti-Poaching & Ranger Patrols",
        subtitle: "Park Protection · Field Teams",
        category: "Endangered Species and Conservation",
        description: "Dedicated rangers and monitoring teams protecting wildlife habitats and deterring illegal poaching.",
        meta: "Habitat Security",
        image: "images/park-rangers.webp",
        alt: "Park rangers patrolling protected forest terrain"
    },
    {
        title: "Okapi Wildlife Reserve",
        subtitle: "Ituri · UNESCO Conservation Area",
        category: "Endangered Species and Conservation",
        description: "Protected forest reserve safeguarding okapis, primates, and traditional forest livelihoods.",
        meta: "UNESCO Reserve",
        image: "images/okapi-reserve.webp",
        alt: "Protected forest inside the Okapi Wildlife Reserve"
    },
    {
        title: "Bonobo Sanctuary Programs",
        subtitle: "Forest Sanctuaries · Rehabilitation",
        category: "Endangered Species and Conservation",
        description: "Conservation initiatives rescuing orphaned bonobos and protecting core forest habitats.",
        meta: "Species Recovery",
        image: "images/bonobo-sanctuary.webp",
        alt: "Rehabilitated bonobos in a forest sanctuary"
    },
    {
        title: "Primate Veterinary Care",
        subtitle: "Health Monitoring · Wildlife Vets",
        category: "Endangered Species and Conservation",
        description: "Veterinary monitoring helping track and treat injuries or illnesses in wild gorillas and apes.",
        meta: "Wildlife Health",
        image: "images/primate-vet.webp",
        alt: "Wildlife health team monitoring forest primates"
    },
    {
        title: "Community Forest Management",
        subtitle: "Local Stewardship · Shared Benefits",
        category: "Endangered Species and Conservation",
        description: "Partnering with nearby communities so conservation supports local schools, clinics, and incomes.",
        meta: "Community Led",
        image: "images/community-forest.webp",
        alt: "Community stewards beside a protected woodland"
    },
    {
        title: "Reforestation & Buffer Zones",
        subtitle: "Land Restoration · Tree Planting",
        category: "Endangered Species and Conservation",
        description: "Restoring degraded slopes and planting native trees to ease pressure on core park forests.",
        meta: "Land Restoration",
        image: "images/reforestation.webp",
        alt: "Young native trees planted in a reforestation zone"
    },
    {
        title: "Sustainable Fuel Alternatives",
        subtitle: "Energy Transition · Reduced Charcoal",
        category: "Endangered Species and Conservation",
        description: "Promoting cleaner cooking and sustainable woodlots to slow deforestation around towns.",
        meta: "Forest Protection",
        image: "images/clean-energy.webp",
        alt: "Sustainable woodlot and clean energy initiative"
    },
    {
        title: "Wildlife Corridor Protection",
        subtitle: "Connected Habitats · Migration",
        category: "Endangered Species and Conservation",
        description: "Keeping forest and savanna corridors open so animals can move safely between habitats.",
        meta: "Habitat Connectivity",
        image: "images/wildlife-corridor.webp",
        alt: "Green wildlife corridor linking two forest blocks"
    },
    {
        title: "Environmental Education",
        subtitle: "Youth & Schools · Awareness",
        category: "Endangered Species and Conservation",
        description: "Teaching students and local residents about native wildlife, watersheds, and ecosystems.",
        meta: "Public Awareness",
        image: "images/eco-education.webp",
        alt: "Students learning outdoors about local biodiversity"
    },
    {
        title: "Biodiversity Research & Monitoring",
        subtitle: "Field Science · Camera Traps",
        category: "Endangered Species and Conservation",
        description: "Ecological surveys and monitoring tracking species populations and forest health over time.",
        meta: "Field Research",
        image: "images/field-research.webp",
        alt: "Researchers surveying rainforest biodiversity"
    },

    // 8. Ecotourism in the DRC (10)
    {
        title: "Guided Gorilla Trekking",
        subtitle: "Virunga & Kahuzi-Biéga · Regulated Visits",
        category: "Ecotourism in the DRC",
        description: "Small-group, permit-guided treks supporting park conservation and local communities.",
        meta: "Guided Trekking",
        image: "images/gorilla-trek.webp",
        alt: "Hikers on a guided gorilla trekking trail"
    },
    {
        title: "Volcano & Highland Hikes",
        subtitle: "Eastern DRC · Guided Trails",
        category: "Ecotourism in the DRC",
        description: "Guided hikes across volcanic ridges, highland trails, and scenic mountain viewpoints.",
        meta: "Mountain Trails",
        image: "images/volcano-hike.webp",
        alt: "Trekkers hiking along a volcanic ridge"
    },
    {
        title: "Congo River Boat Journeys",
        subtitle: "River Travel · Scenic Waterways",
        category: "Ecotourism in the DRC",
        description: "River routes revealing shifting riverbanks, fishing villages, and equatorial scenery.",
        meta: "River Travel",
        image: "images/river-journey.webp",
        alt: "Wooden boat traveling along the Congo River"
    },
    {
        title: "Waterfall & Gorge Excursions",
        subtitle: "Kongo Central & Katanga · Nature Spots",
        category: "Ecotourism in the DRC",
        description: "Day and weekend visits to waterfalls and river gorges with local guides.",
        meta: "Waterfall Visits",
        image: "images/waterfall-tour.webp",
        alt: "Visitors viewing a waterfall and rocky gorge"
    },
    {
        title: "Birdwatching & Nature Walks",
        subtitle: "Forests, Lakes & Marshes",
        category: "Ecotourism in the DRC",
        description: "Low-impact birding and nature walks highlighting endemic and migratory species.",
        meta: "Birdwatching",
        image: "images/birdwatching.webp",
        alt: "Birdwatching along a forest-lined lake"
    },
    {
        title: "Local Cultural & Heritage Tours",
        subtitle: "Artisans, Markets & Traditions",
        category: "Ecotourism in the DRC",
        description: "Respectful visits celebrating local crafts, music, storytelling, and regional heritage.",
        meta: "Cultural Heritage",
        image: "images/heritage-tour.webp",
        alt: "Traditional crafts and local cultural gathering"
    },
    {
        title: "Certified Local Guides",
        subtitle: "Community Employment · Safety",
        category: "Ecotourism in the DRC",
        description: "Hiring local trackers and guides who share deep ecological knowledge and support families.",
        meta: "Local Guides",
        image: "images/local-guides.webp",
        alt: "Local park guide leading visitors along a forest trail"
    },
    {
        title: "Leave-No-Trace Travel",
        subtitle: "Responsible Habits · Zero Litter",
        category: "Ecotourism in the DRC",
        description: "Packing out waste, staying on marked paths, and keeping respectful distance from wildlife.",
        meta: "Low-Impact Ethics",
        image: "images/leave-no-trace.webp",
        alt: "Clean, undisturbed forest footpath"
    },
    {
        title: "Eco-Lodges & Community Stays",
        subtitle: "Regional Hospitality · Local Sourcing",
        category: "Ecotourism in the DRC",
        description: "Staying at lodges and guesthouses that source local food and support nearby communities.",
        meta: "Eco Hospitality",
        image: "images/eco-lodge.webp",
        alt: "Timber eco-lodge overlooking a scenic valley"
    },
    {
        title: "Permit & Conservation Funding",
        subtitle: "Visitor Fees · Park Support",
        category: "Ecotourism in the DRC",
        description: "Official visitor permits and fees helping fund protected area operations and conservation.",
        meta: "Conservation Funding",
        image: "images/park-permits.webp",
        alt: "Park visitor center supporting conservation funding"
    },

    // 9. Mineral Resources (10)
    {
        title: "Cobalt Deposits",
        subtitle: "Lualaba & Haut-Katanga · Battery Metal",
        category: "Mineral Resources",
        description: "Major global source of cobalt used in rechargeable batteries and modern electronics.",
        meta: "Critical Mineral",
        image: "images/cobalt.webp",
        alt: "Cobalt-bearing ore and mining site in Lualaba"
    },
    {
        title: "Copper Belt",
        subtitle: "Katanga Region · Industrial Metal",
        category: "Mineral Resources",
        description: "Rich copper deposits supporting electrical wiring, infrastructure, and regional industry.",
        meta: "Industrial Metal",
        image: "images/copperbelt.webp",
        alt: "Copper mining and processing facilities in Katanga"
    },
    {
        title: "Alluvial & Kimberlite Diamonds",
        subtitle: "Kasaï Region · Gem & Industrial Stones",
        category: "Mineral Resources",
        description: "Longstanding diamond-producing region centered around Mbuji-Mayi and Tshikapa.",
        meta: "Mineral Resource",
        image: "images/diamonds.webp",
        alt: "Diamond mining terrain in the Kasaï region"
    },
    {
        title: "Cassiterite (Tin)",
        subtitle: "East & Southeast · Tin Ore",
        category: "Mineral Resources",
        description: "Tin-bearing ore mined in eastern and southeastern provinces for solder and alloys.",
        meta: "Tin Ore",
        image: "images/cassiterite.webp",
        alt: "Cassiterite mineral ore samples"
    },
    {
        title: "Coltan (Tantalum Ore)",
        subtitle: "Eastern DRC · Electronics Metal",
        category: "Mineral Resources",
        description: "Source of tantalum used in capacitors for phones, computers, and precision electronics.",
        meta: "Tantalum Ore",
        image: "images/coltan.webp",
        alt: "Dark coltan mineral ore used in electronics"
    },
    {
        title: "Wolframite (Tungsten)",
        subtitle: "Eastern Provinces · Hard Metal Ore",
        category: "Mineral Resources",
        description: "Tungsten ore valued for high heat resistance and industrial cutting tools.",
        meta: "Tungsten Ore",
        image: "images/wolframite.webp",
        alt: "Wolframite tungsten ore specimen"
    },
    {
        title: "Gold Deposits",
        subtitle: "Ituri, Kivu & Haut-Uélé",
        category: "Mineral Resources",
        description: "Gold occurrences across northern and eastern regions with both industrial and artisanal activity.",
        meta: "Precious Metal",
        image: "images/gold-mining.webp",
        alt: "Gold mining region in northeastern DRC"
    },
    {
        title: "Zinc & Germanium",
        subtitle: "Haut-Katanga · Specialty Metals",
        category: "Mineral Resources",
        description: "Zinc and trace specialty metals associated with southern mineral belts.",
        meta: "Specialty Metals",
        image: "images/zinc-germanium.webp",
        alt: "Metallurgical plant processing zinc and specialty metals"
    },
    {
        title: "Lithium & Battery Minerals",
        subtitle: "Southeast DRC · Energy Transition",
        category: "Mineral Resources",
        description: "Mineral resources tied to growing global demand for energy storage and electric vehicles.",
        meta: "Energy Minerals",
        image: "images/lithium.webp",
        alt: "Mineral deposit site in southeastern DRC"
    },
    {
        title: "Responsible Sourcing & Traceability",
        subtitle: "Supply Chains · Worker Safety",
        category: "Mineral Resources",
        description: "Efforts to improve transparency, environmental care, and safety across mining supply chains.",
        meta: "Supply Chain Care",
        image: "images/responsible-mining.webp",
        alt: "Tagged mineral bags for responsible supply chain traceability"
    }
];

const EXPLORE_BATCH_SIZE = 10;
let currentExploreCategory = "All";
let renderedExploreCount = 0;

function renderExplore(category = "All", append = false) {
    const grid = document.querySelector("#city-grid");
    const count = document.querySelector("#city-count");
    const loadMoreButton = document.querySelector("#load-more");

    if (!grid || !count) return;

    if (!append) {
        currentExploreCategory = category;
        renderedExploreCount = 0;
        grid.innerHTML = "";
    }

    const visibleItems = currentExploreCategory === "All"
        ? exploreItems
        : exploreItems.filter(
            (item) => item.category === currentExploreCategory
        );

    const startIndex = renderedExploreCount;
    const nextItems = visibleItems.slice(
        startIndex,
        startIndex + EXPLORE_BATCH_SIZE
    );

    grid.insertAdjacentHTML("beforeend", nextItems.map((item, index) => {
        const itemIndex = startIndex + index;

        return `
            <article class="city-card">
                <img src="${item.image}" alt="${item.alt}"
                    width="600" height="450"
                    ${itemIndex > 1 ? 'loading="lazy"' : ""}>
                <div class="city-card-body">
                    <span class="card-kicker">${item.category.toUpperCase()}</span>
                    <h3>${item.title}</h3>
                    <p class="city-province">${item.subtitle}</p>
                    <p>${item.description}</p>
                    <span class="city-population">${item.meta}</span>
                </div>
            </article>
        `;
    }).join(""));

    renderedExploreCount += nextItems.length;

    const noun = visibleItems.length === 1 ? "topic" : "topics";
    count.textContent = currentExploreCategory === "All"
        ? `Showing ${renderedExploreCount} of ${visibleItems.length} ${noun}`
        : `Showing ${renderedExploreCount} of ${visibleItems.length} ${noun} in ${currentExploreCategory}`;

    if (loadMoreButton) {
        loadMoreButton.hidden = renderedExploreCount >= visibleItems.length;
    }
}

const loadMoreButton = document.querySelector("#load-more");

if (loadMoreButton) {
    loadMoreButton.addEventListener("click", () => {
        renderExplore(currentExploreCategory, true);
    });
}

const isExplorePage = Boolean(document.querySelector('[data-region="National Parks of DRC"]'));

if (isExplorePage && filterButtons.length) {
    const savedCategory = localStorage.getItem("drc-selected-explore") || "All";

    filterButtons.forEach((btn) => {
        const isActive = btn.dataset.region === savedCategory;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
    });

    renderExplore(savedCategory);

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedCategory = button.dataset.region;
            localStorage.setItem("drc-selected-explore", selectedCategory);

            filterButtons.forEach((btn) => {
                const isActive = btn === button;
                btn.classList.toggle("active", isActive);
                btn.setAttribute("aria-pressed", String(isActive));
            });

            renderExplore(selectedCategory);
        });
    });
}