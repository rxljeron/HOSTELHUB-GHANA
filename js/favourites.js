// HOSTELHUB GHANA - MY FAVOURITES

const favouriteHostels = [
    {
        name: "Heavens Gate Hostel",
        university: "UPSA",
        location: "UPSA Area, Accra",
        image: "images/hostels/heavens-gate.jpg"
    },
    {
        name: "Prestige Hostel",
        university: "UPSA",
        location: "UPSA Area, Accra",
        image: "images/hostels/prestige.jpg"
    },
    {
        name: "Goodwill Plaza Hostel",
        university: "UPSA",
        location: "UPSA Area, Accra",
        image: "images/hostels/goodwill.jpg"
    },
    {
        name: "UPSA Hostels",
        university: "UPSA",
        location: "UPSA Campus, Accra",
        image: "images/hostels/upsa-hostels.jpg"
    },
    {
        name: "Makassela Hostels",
        university: "UPSA",
        location: "UPSA Area, Accra",
        image: "images/hostels/makassela.jpg"
    },
    {
        name: "The Ash Hostel",
        university: "UPSA",
        location: "UPSA Area, Accra",
        image: "images/hostels/ash-hostel.jpg"
    }
];

// DISPLAY SAVED HOSTELS

function displayFavourites() {

    const favouritesList = document.getElementById("favouritesList");

    const savedHostels = JSON.parse(
        localStorage.getItem("hostelhub_favourites")
    ) || [];

    favouritesList.innerHTML = "";

    if (savedHostels.length === 0) {
        favouritesList.innerHTML = `
            <p>You haven't saved any hostels yet. ❤️</p>
            <a href="hostels.html">Explore Hostels</a>
        `;
        return;
    }

    savedHostels.forEach(savedName => {

        const hostel = favouriteHostels.find(
            item => item.name === savedName
        );

        if (!hostel) return;

        const card = document.createElement("div");
        card.className = "favourite-card";

        card.innerHTML = `
            <img src="${hostel.image}" alt="${hostel.name}">

            <div class="favourite-info">
                <span>${hostel.university}</span>

                <h3>${hostel.name}</h3>

                <p>${hostel.location}</p>

                <a href="hostel-details.html?hostel=${encodeURIComponent(hostel.name)}">
                    View Details →
                </a>

                <button class="remove-favourite">
                    Remove ❤️
                </button>
            </div>
        `;

        card.querySelector(".remove-favourite").addEventListener("click", function () {

            let updatedFavourites = JSON.parse(
                localStorage.getItem("hostelhub_favourites")
            ) || [];

            updatedFavourites = updatedFavourites.filter(
                name => name !== hostel.name
            );

            localStorage.setItem(
                "hostelhub_favourites",
                JSON.stringify(updatedFavourites)
            );

            displayFavourites();

        });

        favouritesList.appendChild(card);

    });
}

// LOAD FAVOURITES

displayFavourites();