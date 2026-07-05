

const API_URL = "https://demohotelsapi.pythonanywhere.com/hotels/";

let hotels = [];

async function fetchHotels() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    hotels = data.data;

    displayHotels(hotels);
  } catch (error) {
    console.log("Error fetching data:", error);
  }
}

function displayHotels(hotelsList) {
  const container = document.getElementById("hotel-container");
  container.innerHTML = "";

  hotelsList.forEach(hotel => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${hotel.thumbnail}" />
      <h3>${hotel.name}</h3>
      <p>${hotel.location}</p>
      <p>₹${hotel.price}</p>
      <button class="btn" onclick="showDetails(${hotel.id})">View Details</button>
    `;

    container.appendChild(card);
  });
}

// 🔍 Search
document.getElementById("search").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  const filtered = hotels.filter(hotel =>
    (hotel.name || "").toLowerCase().includes(value)
  );

  displayHotels(filtered);
});

// Start
fetchHotels();