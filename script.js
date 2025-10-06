// Initialize map
let map;
let currentRoute = null;
let userMarker = null;
let markers = [];
let measureMode = false;
let measurePoints = [];
let measureLine = null;

// Map layers
const mapLayers = {
  default: L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
  }),
  satellite: L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "© Esri",
    }
  ),
  dark: L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    {
      attribution: "© CARTO",
    }
  ),
  terrain: L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenTopoMap",
  }),
};

// Sample locations data
const locations = [
  {
    id: 1,
    name: "Monumen Nasional",
    category: "tourist_attraction",
    lat: -6.1751,
    lng: 106.865,
    address: "Jl. Medan Merdeka, Jakarta Pusat",
    phone: "+62 21 3823456",
    website: "www.monas.go.id",
    rating: 4.8,
    reviews: 3247,
    hours: "Buka: 08:00 - 16:00",
    description:
      "Monumen Nasional atau Monas adalah tugu peringatan setinggi 132 meter yang didirikan untuk mengenang perjuangan rakyat Indonesia merebut kemerdekaan dari pemerintahan kolonial Hindia Belanda.",
    price: "$$",
    image: "https://picsum.photos/seed/monas/600/400.jpg",
    features: ["WiFi Gratis", "Parkir", "Aksesibel", "Toilet", "Mushola"],
  },
  {
    id: 2,
    name: "Bundaran HI",
    category: "tourist_attraction",
    lat: -6.2297,
    lng: 106.8295,
    address: "Jl. MH Thamrin, Jakarta Pusat",
    phone: "+62 21 3823457",
    website: "www.jakarta.go.id",
    rating: 4.6,
    reviews: 1834,
    hours: "Buka 24 jam",
    description:
      "Bundaran Hotel Indonesia adalah sebuah bundaran yang terletak di Jakarta Pusat, Indonesia. Bundaran ini terletak di tengah Jalan MH Thamrin.",
    price: "$",
    image: "https://picsum.photos/seed/bundaranhi/600/400.jpg",
    features: ["WiFi Gratis", "Parkir", "Aksesibel"],
  },
  {
    id: 3,
    name: "Stasiun Gambir",
    category: "transit",
    lat: -6.1944,
    lng: 106.8229,
    address: "Jl. Medan Merdeka Timur No. 1, Jakarta",
    phone: "+62 21 3823458",
    website: "www.kai.co.id",
    rating: 4.3,
    reviews: 4421,
    hours: "Buka 24 jam",
    description:
      "Stasiun Gambir adalah stasiun kereta api kelas besar yang terletak di Jakarta Pusat, tepatnya di sisi timur Lapangan Banteng.",
    price: "$",
    image: "https://picsum.photos/seed/gambir/600/400.jpg",
    features: [
      "WiFi Gratis",
      "Parkir",
      "Aksesibel",
      "Toilet",
      "Mushola",
      "ATM",
      "Restoran",
    ],
  },
  {
    id: 4,
    name: "Taman Mini Indonesia Indah",
    category: "tourist_attraction",
    lat: -6.3025,
    lng: 106.8975,
    address: "Jl. Raya Taman Mini, Jakarta Timur",
    phone: "+62 21 8778899",
    website: "www.tamanmini.com",
    rating: 4.7,
    reviews: 6632,
    hours: "Buka: 07:00 - 21:00",
    description:
      "Taman Mini Indonesia Indah (TMII) adalah sebuah taman wisata dengan tema budaya Indonesia di Jakarta.",
    price: "$$$",
    image: "https://picsum.photos/seed/tmii/600/400.jpg",
    features: [
      "WiFi Gratis",
      "Parkir Luas",
      "Aksesibel",
      "Toilet",
      "Mushola",
      "Restoran",
      "ATM",
    ],
  },
  {
    id: 5,
    name: "Ancol Dreamland",
    category: "tourist_attraction",
    lat: -6.1265,
    lng: 106.8303,
    address: "Jl. Lodan Timur No.7, Jakarta Utara",
    phone: "+62 21 6471234",
    website: "www.ancol.com",
    rating: 4.5,
    reviews: 5521,
    hours: "Buka: 06:00 - 24:00",
    description:
      "Taman Impian Jaya Ancol adalah sebuah kawasan wisata di Jakarta Utara. Ancol sering disebut sebagai 'Dunia Fantasi Indonesia'.",
    price: "$$$",
    image: "https://picsum.photos/seed/ancol/600/400.jpg",
    features: [
      "WiFi Gratis",
      "Parkir Luas",
      "Aksesibel",
      "Toilet",
      "Mushola",
      "Restoran",
      "ATM",
      "Hotel",
    ],
  },
];

// Sample places for categories
const samplePlaces = {
  restaurant: [
    {
      name: "Restaurant Padang Sederhana",
      distance: "0.5 km",
      rating: 4.7,
      price: "$$",
      status: "Buka",
      image: "padang",
    },
    {
      name: "Warung Nasi Ampera",
      distance: "0.8 km",
      rating: 4.5,
      price: "$",
      status: "Buka",
      image: "ampera",
    },
    {
      name: "Rumah Makan Minang",
      distance: "1.2 km",
      rating: 4.3,
      price: "$$",
      status: "Buka",
      image: "minang",
    },
    {
      name: "Kedai Kopi Kenangan",
      distance: "1.5 km",
      rating: 4.8,
      price: "$$",
      status: "Buka",
      image: "kopi",
    },
    {
      name: "Sushi Tei",
      distance: "2.0 km",
      rating: 4.6,
      price: "$$$",
      status: "Buka",
      image: "sushi",
    },
  ],
  hotel: [
    {
      name: "Hotel Indonesia Kempinski",
      distance: "0.8 km",
      rating: 4.8,
      price: "$$$$",
      status: "Buka",
      image: "kempinski",
    },
    {
      name: "Grand Hyatt Jakarta",
      distance: "1.0 km",
      rating: 4.7,
      price: "$$$$",
      status: "Buka",
      image: "hyatt",
    },
    {
      name: "Hotel Borobudur",
      distance: "1.5 km",
      rating: 4.5,
      price: "$$$",
      status: "Buka",
      image: "borobudur",
    },
    {
      name: "Ibis Jakarta",
      distance: "2.2 km",
      rating: 4.2,
      price: "$$",
      status: "Buka",
      image: "ibis",
    },
  ],
  attraction: [
    {
      name: "Monas",
      distance: "2.0 km",
      rating: 4.8,
      price: "$",
      status: "Buka",
      image: "monas",
    },
    {
      name: "Istana Merdeka",
      distance: "2.2 km",
      rating: 4.6,
      price: "",
      status: "Tutup",
      image: "istana",
    },
    {
      name: "Museum Nasional",
      distance: "2.5 km",
      rating: 4.4,
      price: "$",
      status: "Buka",
      image: "museum",
    },
    {
      name: "Dufan",
      distance: "8.5 km",
      rating: 4.5,
      price: "$$$",
      status: "Buka",
      image: "dufan",
    },
  ],
  shopping: [
    {
      name: "Grand Indonesia",
      distance: "0.5 km",
      rating: 4.7,
      price: "",
      status: "Buka",
      image: "gi",
    },
    {
      name: "Plaza Indonesia",
      distance: "0.7 km",
      rating: 4.6,
      price: "",
      status: "Buka",
      image: "plaza",
    },
    {
      name: "Thamrin City",
      distance: "1.0 km",
      rating: 4.3,
      price: "",
      status: "Buka",
      image: "thamrin",
    },
    {
      name: "Central Park",
      distance: "3.5 km",
      rating: 4.5,
      price: "",
      status: "Buka",
      image: "centralpark",
    },
  ],
};

// Initialize map when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  initializeMap();
  setupEventListeners();
  addMarkers();
  initializeMiniMap();
  updateCoordinates();
});

function initializeMap() {
  map = L.map("map", {
    center: [-6.2088, 106.8456],
    zoom: 13,
    zoomControl: false,
    attributionControl: false,
  });

  mapLayers.default.addTo(map);

  // Update zoom level display
  map.on("zoomend", function () {
    document.getElementById("zoom-level").textContent = map.getZoom();
  });

  // Update coordinates on mouse move
  map.on("mousemove", function (e) {
    const lat = e.latlng.lat.toFixed(4);
    const lng = e.latlng.lng.toFixed(4);
    document.querySelector(".coord-value").textContent = `${lat}°S, ${lng}°E`;
  });

  // Add click event for measure mode
  map.on("click", function (e) {
    if (measureMode) {
      addMeasurePoint(e.latlng);
    }
  });
}

function setupEventListeners() {
  // Menu toggle
  document.getElementById("menu-btn").addEventListener("click", toggleSidebar);
  document
    .getElementById("close-sidebar")
    .addEventListener("click", toggleSidebar);

  // User menu
  document
    .getElementById("user-menu-btn")
    .addEventListener("click", toggleUserMenu);

  // Header buttons
  document
    .getElementById("directions-btn")
    .addEventListener("click", showDirectionsPanel);
  document
    .getElementById("places-btn")
    .addEventListener("click", showPlacesPanel);
  document
    .getElementById("saved-btn")
    .addEventListener("click", () => showToast("Tempat tersimpan"));
  document
    .getElementById("premium-btn")
    .addEventListener("click", () =>
      showToast("Fitur Premium akan segera hadir!")
    );

  // Search functionality
  const searchInput = document.getElementById("search-input");
  const searchSuggestions = document.getElementById("search-suggestions");

  searchInput.addEventListener("focus", () => {
    searchSuggestions.classList.add("active");
  });

  searchInput.addEventListener("blur", () => {
    setTimeout(() => {
      searchSuggestions.classList.remove("active");
    }, 200);
  });

  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      searchLocation(this.value);
      searchSuggestions.classList.remove("active");
    }
  });

  document
    .getElementById("clear-search")
    .addEventListener("click", function () {
      searchInput.value = "";
      searchInput.focus();
    });

  // Map controls
  document
    .getElementById("zoom-in")
    .addEventListener("click", () => map.zoomIn());
  document
    .getElementById("zoom-out")
    .addEventListener("click", () => map.zoomOut());
  document
    .getElementById("location-btn")
    .addEventListener("click", getCurrentLocation);
  document.getElementById("compass-btn").addEventListener("click", resetNorth);
  document
    .getElementById("fullscreen-btn")
    .addEventListener("click", toggleFullscreen);

  // Map style buttons
  document.querySelectorAll(".style-card").forEach((btn) => {
    btn.addEventListener("click", function () {
      document
        .querySelectorAll(".style-card")
        .forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      changeMapStyle(this.dataset.style);
    });
  });

  // Layer toggles
  document
    .getElementById("traffic-layer")
    .addEventListener("click", function () {
      const checkbox = this.querySelector('input[type="checkbox"]');
      checkbox.checked = !checkbox.checked;
      toggleTrafficLayer(checkbox.checked);
    });

  document
    .getElementById("transit-layer")
    .addEventListener("click", function () {
      const checkbox = this.querySelector('input[type="checkbox"]');
      checkbox.checked = !checkbox.checked;
      toggleTransitLayer(checkbox.checked);
    });

  document
    .getElementById("weather-layer")
    .addEventListener("click", function () {
      const checkbox = this.querySelector('input[type="checkbox"]');
      checkbox.checked = !checkbox.checked;
      toggleWeatherWidget(checkbox.checked);
    });

  // Quick actions
  document
    .getElementById("measure-btn")
    .addEventListener("click", toggleMeasureMode);
  document
    .getElementById("area-btn")
    .addEventListener("click", () =>
      showToast("Mode ukur area akan segera hadir")
    );
  document
    .getElementById("screenshot-btn")
    .addEventListener("click", takeScreenshot);
  document.getElementById("export-btn").addEventListener("click", exportMap);

  // Directions panel
  document
    .getElementById("close-directions")
    .addEventListener("click", hideDirectionsPanel);
  document
    .getElementById("swap-directions")
    .addEventListener("click", swapDirections);
  document
    .getElementById("add-destination")
    .addEventListener("click", addDestination);
  document
    .getElementById("search-route")
    .addEventListener("click", searchRoute);

  // Location input buttons
  document.querySelectorAll(".input-action").forEach((btn) => {
    btn.addEventListener("click", function () {
      const targetId = this.dataset.target;
      if (this.querySelector(".fa-crosshairs")) {
        getCurrentLocationForInput(targetId);
      }
    });
  });

  // Travel modes
  document.querySelectorAll(".travel-mode").forEach((btn) => {
    btn.addEventListener("click", function () {
      document
        .querySelectorAll(".travel-mode")
        .forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // Places panel
  document
    .getElementById("close-places")
    .addEventListener("click", hidePlacesPanel);

  // Category buttons
  document.querySelectorAll(".category-tab").forEach((btn) => {
    btn.addEventListener("click", function () {
      document
        .querySelectorAll(".category-tab")
        .forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      loadPlaces(this.dataset.category);
    });
  });

  // Filter chips
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", function () {
      this.classList.toggle("active");
      filterPlaces();
    });
  });

  // Info card
  document.getElementById("close-info").addEventListener("click", hideInfoCard);
  document
    .getElementById("info-directions")
    .addEventListener("click", getDirections);
  document.getElementById("info-save").addEventListener("click", savePlace);
  document.getElementById("info-share").addEventListener("click", sharePlace);
  document.getElementById("info-call").addEventListener("click", callPlace);

  // Gallery navigation
  document.querySelectorAll(".gallery-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      if (this.classList.contains("prev")) {
        navigateGallery(-1);
      } else {
        navigateGallery(1);
      }
    });
  });

  // Weather widget
  document
    .getElementById("close-weather")
    .addEventListener("click", hideWeatherWidget);

  // Close panels when clicking outside
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".sidebar") && !e.target.closest(".menu-trigger")) {
      document.getElementById("sidebar").classList.remove("active");
    }

    if (!e.target.closest(".user-menu") && !e.target.closest(".user-avatar")) {
      document.getElementById("user-dropdown").classList.remove("active");
    }
  });
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("active");
}

function toggleUserMenu() {
  document.getElementById("user-dropdown").classList.toggle("active");
}

function showDirectionsPanel() {
  document.getElementById("sidebar").classList.remove("active");
  document.getElementById("directions-panel").classList.add("active");
  document.getElementById("places-panel").classList.remove("active");
}

function hideDirectionsPanel() {
  document.getElementById("directions-panel").classList.remove("active");
}

function showPlacesPanel() {
  document.getElementById("sidebar").classList.remove("active");
  document.getElementById("places-panel").classList.add("active");
  document.getElementById("directions-panel").classList.remove("active");
  loadPlaces("restaurant");
}

function hidePlacesPanel() {
  document.getElementById("places-panel").classList.remove("active");
}

function changeMapStyle(style) {
  Object.values(mapLayers).forEach((layer) => map.removeLayer(layer));
  mapLayers[style].addTo(map);
  showToast(
    `Gaya peta diubah ke ${
      style === "default"
        ? "Default"
        : style === "dark"
        ? "Gelap"
        : style === "satellite"
        ? "Satelit"
        : "Terrain"
    }`
  );
}

function getCurrentLocation() {
  if (navigator.geolocation) {
    showLoading();
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        map.setView([lat, lng], 15);

        if (userMarker) {
          map.removeLayer(userMarker);
        }

        userMarker = L.marker([lat, lng], {
          icon: L.divIcon({
            className: "user-marker",
            html: '<div style="background: #4285f4; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>',
            iconSize: [22, 22],
          }),
        })
          .addTo(map)
          .bindPopup("Lokasi Anda");

        hideLoading();
        showToast("Lokasi ditemukan");
      },
      (error) => {
        hideLoading();
        showToast("Gagal mendapatkan lokasi");
      }
    );
  } else {
    showToast("Geolocation tidak didukung");
  }
}

function getCurrentLocationForInput(inputId) {
  if (navigator.geolocation) {
    showLoading();
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        document.getElementById(inputId).value = `${lat.toFixed(
          6
        )}, ${lng.toFixed(6)}`;
        hideLoading();
        showToast("Lokasi berhasil digunakan");
      },
      (error) => {
        hideLoading();
        showToast("Gagal mendapatkan lokasi");
      }
    );
  }
}

function swapDirections() {
  const fromInput = document.getElementById("from-input");
  const toInput = document.getElementById("to-input");
  const temp = fromInput.value;
  fromInput.value = toInput.value;
  toInput.value = temp;
}

function addDestination() {
  showToast("Fitur tambah tujuan akan segera hadir");
}

function searchRoute() {
  const from = document.getElementById("from-input").value;
  const to = document.getElementById("to-input").value;

  if (!from || !to) {
    showToast("Mohon isi titik awal dan tujuan");
    return;
  }

  showLoading();

  // Simulate route search
  setTimeout(() => {
    hideLoading();
    hideDirectionsPanel();

    // Draw sample route
    const routeCoords = [
      [-6.2088, 106.8456],
      [-6.19, 106.84],
      [-6.1751, 106.865],
    ];

    if (currentRoute) {
      map.removeLayer(currentRoute);
    }

    currentRoute = L.polyline(routeCoords, {
      color: "#4285f4",
      weight: 5,
      opacity: 0.8,
      smoothFactor: 1,
    }).addTo(map);

    map.fitBounds(currentRoute.getBounds());

    // Show route results
    const routeResults = document.getElementById("route-results");
    routeResults.innerHTML = `
            <div class="route-result-item">
                <div class="route-info">
                    <div class="route-time">25 menit</div>
                    <div class="route-distance">12.5 km</div>
                    <div class="route-via">via Jl. Sudirman</div>
                </div>
                <div class="route-details">
                    <div class="route-mode">Mobil</div>
                    <div class="route-traffic">Lalu lintas lancar</div>
                </div>
            </div>
            <div class="route-result-item alternative">
                <div class="route-info">
                    <div class="route-time">30 menit</div>
                    <div class="route-distance">14.2 km</div>
                    <div class="route-via">via Jl. Thamrin</div>
                </div>
                <div class="route-details">
                    <div class="route-mode">Mobil</div>
                    <div class="route-traffic">Sedang ramai</div>
                </div>
            </div>
        `;
    routeResults.classList.add("active");

    showToast("Rute ditemukan!");
  }, 1500);
}

function loadPlaces(category) {
  const placesList = document.getElementById("places-list");
  const places = samplePlaces[category] || [];

  placesList.innerHTML = places
    .map(
      (place) => `
        <div class="place-card" data-name="${place.name}">
            <div class="place-header">
                <img src="https://picsum.photos/seed/${
                  place.image
                }/60/60.jpg" alt="${place.name}" class="place-image">
                <div class="place-info">
                    <h4>${place.name}</h4>
                    <div class="place-category">${getCategoryName(
                      category
                    )} • ${place.distance}</div>
                    <div class="place-rating">
                        ${generateStars(place.rating)}
                        <span>${place.rating}</span>
                    </div>
                </div>
                <div class="place-status ${
                  place.status === "Buka" ? "open" : "closed"
                }">
                    ${place.status}
                </div>
            </div>
        </div>
    `
    )
    .join("");

  // Add click events to place cards
  document.querySelectorAll(".place-card").forEach((item, index) => {
    item.addEventListener("click", () => {
      const placeName = item.dataset.name;
      const place = locations.find((loc) => loc.name === placeName);
      if (place) {
        showPlaceDetails(place);
      }
    });
  });
}

function filterPlaces() {
  showToast("Filter diterapkan");
}

function getCategoryName(category) {
  const names = {
    restaurant: "Restoran",
    hotel: "Hotel",
    attraction: "Wisata",
    shopping: "Belanja",
  };
  return names[category] || "Tempat";
}

function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let stars = "";

  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="fas fa-star"></i>';
  }
  if (hasHalfStar) {
    stars += '<i class="fas fa-star-half-alt"></i>';
  }
  for (let i = fullStars + (hasHalfStar ? 1 : 0); i < 5; i++) {
    stars += '<i class="far fa-star"></i>';
  }

  return stars;
}

function addMarkers() {
  locations.forEach((location) => {
    const marker = L.marker([location.lat, location.lng], {
      icon: L.divIcon({
        className: "custom-marker",
        html: `<div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); width: 30px; height: 30px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 2px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
      }),
    }).addTo(map);

    marker.bindPopup(`<b>${location.name}</b><br>${location.address}`);
    marker.on("click", () => showPlaceDetails(location));
    markers.push(marker);
  });
}

function showPlaceDetails(place) {
  document.getElementById("info-title").textContent = place.name;
  document.getElementById("info-image").src = place.image;
  document.getElementById("info-stars").innerHTML = generateStars(place.rating);
  document.getElementById("info-rating").textContent = place.rating;
  document.getElementById(
    "info-reviews"
  ).textContent = `(${place.reviews} ulasan)`;
  document.getElementById("info-address").textContent = place.address;
  document.getElementById("info-hours").textContent = place.hours;
  document.getElementById("info-phone").textContent = place.phone;
  document.getElementById("info-website").textContent = place.website;
  document.getElementById("info-description").textContent = place.description;

  // Update features
  const featuresGrid = document.querySelector(".features-grid");
  featuresGrid.innerHTML = place.features
    .map(
      (feature) => `
        <div class="feature-item">
            <i class="fas ${getFeatureIcon(feature)}"></i>
            <span>${feature}</span>
        </div>
    `
    )
    .join("");

  document.getElementById("info-card").classList.add("active");
}

function getFeatureIcon(feature) {
  const icons = {
    "WiFi Gratis": "fa-wifi",
    Parkir: "fa-parking",
    Aksesibel: "fa-wheelchair",
    Toilet: "fa-restroom",
    Mushola: "fa-mosque",
    ATM: "fa-credit-card",
    Restoran: "fa-utensils",
    Hotel: "fa-bed",
  };
  return icons[feature] || "fa-check";
}

function hideInfoCard() {
  document.getElementById("info-card").classList.remove("active");
}

function getDirections() {
  const placeName = document.getElementById("info-title").textContent;
  document.getElementById("to-input").value = placeName;
  hideInfoCard();
  showDirectionsPanel();
}

function savePlace() {
  showToast("Tempat disimpan ke favorit");
}

function sharePlace() {
  if (navigator.share) {
    navigator.share({
      title: document.getElementById("info-title").textContent,
      text: document.getElementById("info-address").textContent,
      url: window.location.href,
    });
  } else {
    showToast("Link disalin ke clipboard");
  }
}

function callPlace() {
  const phone = document.getElementById("info-phone").textContent;
  window.location.href = `tel:${phone}`;
}

function navigateGallery(direction) {
  // Implement gallery navigation
  showToast("Navigasi galeri");
}

function toggleTrafficLayer(enabled) {
  if (enabled) {
    showToast("Layer lalu lintas diaktifkan");
    // Add traffic layer implementation
  } else {
    showToast("Layer lalu lintas dinonaktifkan");
  }
}

function toggleTransitLayer(enabled) {
  if (enabled) {
    showToast("Layer transportasi diaktifkan");
    // Add transit layer implementation
  } else {
    showToast("Layer transportasi dinonaktifkan");
  }
}

function toggleWeatherWidget(enabled) {
  const widget = document.getElementById("weather-widget");
  if (enabled) {
    widget.classList.add("active");
  } else {
    widget.classList.remove("active");
  }
}

function hideWeatherWidget() {
  document.getElementById("weather-widget").classList.remove("active");
  document
    .getElementById("weather-layer")
    .querySelector('input[type="checkbox"]').checked = false;
}

function toggleMeasureMode() {
  measureMode = !measureMode;
  const btn = document.getElementById("measure-btn");

  if (measureMode) {
    btn.classList.add("active");
    showToast("Mode pengukuran diaktifkan. Klik pada peta untuk memulai.");
    map.getContainer().style.cursor = "crosshair";
  } else {
    btn.classList.remove("active");
    clearMeasurements();
    map.getContainer().style.cursor = "";
    showToast("Mode pengukuran dinonaktifkan");
  }
}

function addMeasurePoint(latlng) {
  const point = L.circleMarker(latlng, {
    radius: 5,
    fillColor: "#4285f4",
    color: "#fff",
    weight: 2,
    opacity: 1,
    fillOpacity: 0.8,
  }).addTo(map);

  measurePoints.push(point);

  if (measurePoints.length > 1) {
    if (measureLine) {
      map.removeLayer(measureLine);
    }

    const latlngs = measurePoints.map((p) => p.getLatLng());
    measureLine = L.polyline(latlngs, {
      color: "#4285f4",
      weight: 3,
      opacity: 0.7,
      dashArray: "10, 10",
    }).addTo(map);

    // Calculate total distance
    let totalDistance = 0;
    for (let i = 1; i < latlngs.length; i++) {
      totalDistance += latlngs[i - 1].distanceTo(latlngs[i]);
    }

    const distanceText =
      totalDistance < 1000
        ? `${Math.round(totalDistance)} m`
        : `${(totalDistance / 1000).toFixed(2)} km`;

    showToast(`Total jarak: ${distanceText}`);
  }
}

function clearMeasurements() {
  measurePoints.forEach((point) => map.removeLayer(point));
  if (measureLine) {
    map.removeLayer(measureLine);
  }
  measurePoints = [];
  measureLine = null;
}

function takeScreenshot() {
  showToast("Fitur screenshot akan segera hadir");
}

function exportMap() {
  showToast("Mengekspor peta...");
  // Implement export functionality
}

function resetNorth() {
  map.setBearing(0);
  showToast("Peta diorientasikan ke utara");
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
    showToast("Mode layar penuh diaktifkan");
  } else {
    document.exitFullscreen();
    showToast("Mode layar penuh dinonaktifkan");
  }
}

function initializeMiniMap() {
  const miniMap = L.map("mini-map", {
    center: [-6.2088, 106.8456],
    zoom: 10,
    zoomControl: false,
    attributionControl: false,
    dragging: false,
    touchZoom: false,
    scrollWheelZoom: false,
    doubleClickZoom: false,
    boxZoom: false,
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "",
  }).addTo(miniMap);

  // Sync main map with minimap
  map.on("moveend", function () {
    miniMap.setView(map.getCenter(), 10);
  });
}

function updateCoordinates() {
  // Coordinates are updated in the map mousemove event
}

function searchLocation(query) {
  if (!query) return;

  showLoading();

  // Simulate search
  setTimeout(() => {
    hideLoading();
    const location = locations.find((loc) =>
      loc.name.toLowerCase().includes(query.toLowerCase())
    );

    if (location) {
      map.setView([location.lat, location.lng], 16);
      showPlaceDetails(location);
      showToast(`Ditemukan: ${location.name}`);
    } else {
      showToast("Lokasi tidak ditemukan");
    }
  }, 1000);
}

function showLoading() {
  document.getElementById("loading").classList.add("active");
}

function hideLoading() {
  document.getElementById("loading").classList.remove("active");
}

function showToast(message) {
  const toastContainer = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "slideInDown 0.3s ease reverse";
    setTimeout(() => {
      toastContainer.removeChild(toast);
    }, 300);
  }, 3000);
}

// Add custom styles for dynamic elements
const additionalStyles = document.createElement("style");
additionalStyles.textContent = `
    .custom-marker {
        background: transparent !important;
        border: none !important;
    }
    
    .user-marker {
        background: transparent !important;
        border: none !important;
    }
    
    .route-result-item {
        padding: 16px;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 12px;
        margin-bottom: 12px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        cursor: pointer;
        transition: var(--transition-fast);
    }
    
    .route-result-item:hover {
        background: rgba(255, 255, 255, 0.1);
    }
    
    .route-result-item.alternative {
        opacity: 0.7;
    }
    
    .route-info {
        flex: 1;
    }
    
    .route-time {
        font-size: 18px;
        font-weight: 600;
        color: var(--white);
        margin-bottom: 4px;
    }
    
    .route-distance {
        font-size: 14px;
        color: var(--gray);
        margin-bottom: 2px;
    }
    
    .route-via {
        font-size: 12px;
        color: var(--gray-light);
    }
    
    .route-details {
        text-align: right;
    }
    
    .route-mode {
        font-size: 12px;
        color: var(--primary);
        margin-bottom: 2px;
    }
    
    .route-traffic {
        font-size: 11px;
        color: var(--success);
    }
    
    .place-status.open {
        color: var(--success);
    }
    
    .place-status.closed {
        color: var(--danger);
    }
    
    #measure-btn.active {
        background: var(--primary) !important;
        color: var(--white) !important;
    }
`;
