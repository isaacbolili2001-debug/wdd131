const menuButton = document.querySelector('#menu');
const navigation = document.querySelector('.navigation');

menuButton.addEventListener('click', () => {
    navigation.classList.toggle('open');
    menuButton.classList.toggle('open');
})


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
        name: "Nature and Wieldlife"
    }
]

const interestSelect = document.querySelector("#interest");

if (interestSelect) {
    interests.forEach(interest => {
        const option = document.createElement("option");
        option.textContent = interest.name;
        interestSelect.appendChild(option);
    });
}

// Display the current year in the footer
document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#last-modified").textContent = document.lastModified;