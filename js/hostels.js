// HOSTELHUB GHANA SEARCH ENGINE

const searchButton = document.querySelector(".search-hostels-btn");

const universityFilter = document.getElementById("universityFilter");
const budgetFilter = document.getElementById("budgetFilter");
const roomFilter = document.getElementById("roomFilter");
const genderFilter = document.getElementById("genderFilter");

// HOSTEL INFORMATION

const hostels = [
    {
        name: "Heavens Gate Hostel",
        university: "UPSA",
        image: "images/hostels/heavens-gate.jpg",
        location: "UPSA Area"
    },
    {
        name: "Prestige Hostel",
        university: "UPSA",
        image: "images/hostels/prestige.jpg",
        location: "UPSA Area",
        price: null,
        rooms: [],
        gender: "Unknown"
    },
    {
        name: "Goodwill Plaza Hostel",
        university: "UPSA",
        image: "images/hostels/goodwill.jpg",
        location: "UPSA Area",
        price: null,
        rooms: [],
        gender: "Unknown"
    },
    {
        name: "UPSA Hostels",
        university: "UPSA",
        image: "images/hostels/upsa.jpg",
        location: "UPSA Campus",
        price: null,
        rooms: [],
        gender: "Unknown"
    },
    {
        name: "Makassela Hostels",
        university: "UPSA",
        image: "images/hostels/makassela.jpg",
        location: "UPSA Area",
        price: null,
        rooms: [],
        gender: "Unknown"
    },
    {
        name: "The Ash Hostel",
        university: "UPSA",
        image: "images/hostels/the-ash.jpg",
        location: "UPSA Area",
        price: null,
        rooms: [],
        gender: "Unknown"
    }
];

// SEARCH BUTTON FUNCTIONALITY

searchButton.addEventListener("click", function () {

    const selectedUniversity = universityFilter.value;
    const selectedBudget = budgetFilter.value;
    const selectedRoom = roomFilter.value;
    const selectedGender = genderFilter.value;

    let matchingHostels = hostels.filter(function (hostel) {

        const universityMatch =
            !selectedUniversity ||
            hostel.university === selectedUniversity;

        const budgetMatch =
            !selectedBudget ||
            hostel.price === null ||
            hostel.price <= Number(selectedBudget);

        const roomMatch =
            !selectedRoom ||
            hostel.rooms.length === 0 ||
            hostel.rooms.includes(Number(selectedRoom));

        const genderMatch =
            !selectedGender ||
            hostel.gender === "Unknown" ||
            hostel.gender === selectedGender;

        return universityMatch &&
               budgetMatch &&
               roomMatch &&
               genderMatch;
    });

    
const resultsContainer = document.getElementById("searchResultsMessage");

if (matchingHostels.length === 0) {
    resultsContainer.innerHTML = `
        <p class="no-results">No matching hostels found. Try changing your filters.</p>
    `;
} else {
    resultsContainer.innerHTML = `
    <h3>${matchingHostels.length} Matching Hostels Found</h3>

    <div class="search-result-list">

        ${matchingHostels.map(hostel => `
            <div class="search-result-card">

                <img src="${hostel.image}" alt="${hostel.name}">

                <div class="search-result-info">
                    <span>${hostel.location}</span>

                    <h4>${hostel.name}</h4>

                    <p>University: ${hostel.university}</p>

                    <strong>Price to be confirmed</strong>

                    <a href="hostel-details.html?hostel=${encodeURIComponent(hostel.name)}">View Details →</a>
                </div>

            </div>
        `).join("")}

    </div>
`;
    }
});