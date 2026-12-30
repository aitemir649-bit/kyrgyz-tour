 
// =============================================
// KYRGYZ TOUR — ОСНОВНОЙ JAVASCRIPT
// =============================================


// =============================================
// 1. ДОСТОПРИМЕЧАТЕЛЬНОСТИ
// =============================================

const places = [
  {
    id: "issyk-kul",
    name: "Иссык-Куль",
    category: "lake",
    categoryName: "Озеро",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    shortDescription: "Одно из самых известных и красивых озёр Кыргызстана.",
    description: "Иссык-Куль — большое высокогорное озеро, окружённое горами Тянь-Шаня. Оно известно красивыми пейзажами, пляжами и чистым воздухом.",
    history: "Иссык-Куль издавна был важным местом на торговых путях Центральной Азии. С озером связано множество легенд и исторических событий.",
    activities: "Отдых на берегу, прогулки, знакомство с природой и посещение исторических мест.",
    season: "Лето — популярное время для отдыха на берегу. Весна и осень подходят для спокойных прогулок.",
    coordinates: [42.417, 77.250]
  },

  {
    id: "son-kul",
    name: "Сон-Куль",
    category: "lake",
    categoryName: "Озеро",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=900",
    shortDescription: "Высокогорное озеро среди живописных пастбищ.",
    description: "Сон-Куль расположен высоко в горах Нарынской области. Это место известно своими просторами, красивыми пейзажами и традиционным образом жизни кочевников.",
    history: "Район Сон-Куля издавна использовался как летнее пастбище. Здесь сохраняются традиции кочевого скотоводства.",
    activities: "Знакомство с природой, прогулки, посещение юрт и наблюдение за жизнью на пастбищах.",
    season: "Лучшее время для посещения — летние месяцы, когда доступны горные дороги и пастбища.",
    coordinates: [41.82022, 75.12838]
  },

  {
    id: "ala-archa",
    name: "Ала-Арча",
    category: "mountain",
    categoryName: "Горы",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
    shortDescription: "Национальный парк с величественными горными вершинами.",
    description: "Ала-Арча — национальный природный парк неподалёку от Бишкека. Здесь находятся горные вершины, леса, реки и красивые ущелья.",
    history: "Территория парка была создана для сохранения природных богатств Кыргызстана.",
    activities: "Прогулки по оборудованным тропам, наблюдение за природой и посещение живописных мест.",
    season: "Парк посещают круглый год. Перед поездкой важно учитывать погоду и состояние маршрутов.",
    coordinates: [42.56172, 74.48300]
  },

  {
    id: "tash-rabat",
    name: "Таш-Рабат",
    category: "history",
    categoryName: "История",
    image: "https://www.advantour.com/img/kyrgyzstan/images/tash-rabat.jpg",
    shortDescription: "Древний каменный караван-сарай в Нарынской области.",
    description: "Таш-Рабат — исторический каменный караван-сарай, расположенный в Ат-Башинском районе Нарынской области. Его архитектура и горное окружение делают это место одним из интересных памятников Кыргызстана.",
    history: "Таш-Рабат связывают с историей Великого шёлкового пути. Караван-сарай служил местом отдыха для путешественников и торговцев.",
    activities: "Осмотр древнего сооружения, знакомство с историей и прогулки по окружающей горной долине.",
    season: "Наиболее удобный период для поездки обычно приходится на тёплые месяцы.",
    coordinates: [40.82315, 75.288766]
  },

  {
    id: "ala-kul",
    name: "Ала-Куль",
    category: "lake",
    categoryName: "Озеро",
    image: "https://i0.wp.com/kyrgyzguides.com/wp-content/uploads/2021/12/500pxdownload.com-95803969-min.jpeg",
    shortDescription: "Красивое высокогорное озеро среди гор Терскей-Ала-Тоо.",
    description: "Ала-Куль — высокогорное озеро в Иссык-Кульской области. Оно известно необычным бирюзовым цветом воды и суровыми горными пейзажами.",
    history: "Озеро является частью природного наследия горной системы Терскей-Ала-Тоо.",
    activities: "Наблюдение за пейзажами и посещение озера по подходящему маршруту с опытным проводником.",
    season: "Поездки обычно планируют на лето. Горный маршрут требует подготовки и проверки погодных условий.",
    coordinates: [42.31750, 78.53556]
  },

  {
    id: "arslanbob",
    name: "Арсланбоб",
    category: "nature",
    categoryName: "Природа",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900",
    shortDescription: "Знаменитый ореховый лес и живописная природа.",
    description: "Арсланбоб — известная природная местность Джалал-Абадской области. Она привлекает посетителей ореховыми лесами, водопадами и красивыми горными пейзажами.",
    history: "Местность известна своими ореховыми лесами, которые имеют большое природное и хозяйственное значение для региона.",
    activities: "Прогулки по лесу, знакомство с природой и посещение водопадов по безопасным маршрутам.",
    season: "Весна, лето и осень подходят для знакомства с природой.",
    coordinates: [41.342, 72.927]
  },

  {
    id: "burana",
    name: "Башня Бурана",
    category: "history",
    categoryName: "История",
    image: "https://www.nationsonline.org/gallery/Kyrgyzstan/Burana-Tower-Chuy-Valley-Kyrgyzstan.jpg",
    shortDescription: "Исторический памятник древнего города Баласагун.",
    description: "Башня Бурана — исторический памятник в Чуйской области. Она является частью археологического комплекса, связанного с древним городом Баласагун.",
    history: "Башня относится к историческому наследию Караханидского государства и напоминает о развитии городов на Великом шёлковом пути.",
    activities: "Осмотр башни, знакомство с археологическим комплексом и изучение истории региона.",
    season: "Посещать комплекс можно в разные сезоны.",
    coordinates: [42.74647, 75.25021]
  },

  {
    id: "karakol",
    name: "Каракол",
    category: "mountain",
    categoryName: "Город и горы",
    image: "https://www.cbtkarakol.com/storage/app/resources/resize/img_08d511c8c870dcd9cb5813b97577f9fa_800_0_0_0_crop.webp",
    shortDescription: "Город у подножия Тянь-Шаня с богатой историей.",
    description: "Каракол расположен в Иссык-Кульской области. Город известен близостью к горам, интересной архитектурой и разнообразием природных достопримечательностей.",
    history: "Каракол был основан в XIX веке и со временем стал важным культурным и туристическим центром региона.",
    activities: "Знакомство с городом, посещение музеев, прогулки и поездки по окрестностям.",
    season: "Каракол интересен круглый год.",
    coordinates: [42.50208, 78.38650]
  }
];


// =============================================
// 2. КАФЕ И РЕСТОРАНЫ
// =============================================

const cafes = [
  {
    id: "nomad-coffee",
    name: "Nomad Coffee",
    city: "Нарын",
    address: "Улица Ленина, 70, Нарын",
    type: "Кофейня и кафе",
    description: "Кофейня для отдыха и перекуса.",
    icon: "☕",
    coordinates: [41.42873, 75.99675]
  },

  {
    id: "maarek",
    name: "Maarek Resto-Chaykhana",
    city: "Нарын",
    address: "Улица Ленина, 100, Нарын",
    type: "Ресторан и чайхана",
    description: "Место для отдыха и знакомства с центральноазиатской кухней.",
    icon: "🍲",
    coordinates: [41.427904, 75.988723]
  },

  {
    id: "dastorkon",
    name: "Дасторкон",
    city: "Каракол",
    address: "Улица Пржевальского, 107, Каракол",
    type: "Этно-кафе",
    description: "Кафе с блюдами кыргызской и центральноазиатской кухни.",
    icon: "🍽️",
    coordinates: [42.4985, 78.38335]
  },

  {
    id: "u-rybaka",
    name: "Кафе «У Рыбака»",
    city: "Чолпон-Ата",
    address: "Улица Советская, 20, Чолпон-Ата",
    type: "Кафе и ресторан",
    description: "Кафе с рыбными блюдами и разнообразным меню.",
    icon: "🐟",
    coordinates: [42.6514, 77.09708]
  }
];


// =============================================
// 3. ПОЛУЧАЕМ ЭЛЕМЕНТЫ HTML
// =============================================

const placesContainer = document.getElementById("places-container");
const cafesContainer = document.getElementById("cafes-container");

const searchInput = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filter-btn");

const modal = document.getElementById("modal");
const modalImage = document.getElementById("modal-image");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalHistory = document.getElementById("modal-history");
const modalActivities = document.getElementById("modal-activities");
const modalSeason = document.getElementById("modal-season");
const closeModalButton = document.getElementById("close-modal");

const showPlaceMarkers = document.getElementById("show-place-markers");
const showCafeMarkers = document.getElementById("show-cafe-markers");
const showAllMapButton = document.getElementById("show-all-map");

let currentCategory = "all";

let map = null;
let placeMarkersLayer = null;
let cafeMarkersLayer = null;

const cafeMarkers = new Map();


// =============================================
// 4. ЗАЩИТА ТЕКСТА
// =============================================

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return entities[character];
  });
}


// =============================================
// 5. ДОПОЛНИТЕЛЬНЫЕ СТИЛИ
// =============================================

const extraStyles = document.createElement("style");

extraStyles.textContent = `
  #places-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 25px;
  }

  .tour-place-card {
    background: white;
    border-radius: 15px;
    overflow: hidden;
    box-shadow: 0 5px 20px rgba(0,0,0,.08);
    transition: transform .25s, box-shadow .25s;
  }

  .tour-place-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 28px rgba(0,0,0,.13);
  }

  .tour-place-image {
    width: 100%;
    height: 220px;
    object-fit: cover;
    display: block;
  }

  .tour-place-content {
    padding: 20px;
  }

  .tour-place-content h3 {
    margin: 8px 0 10px;
  }

  .tour-place-content p {
    line-height: 1.6;
  }

  .tour-place-category {
    display: inline-block;
    padding: 5px 11px;
    background: #eaf2eb;
    color: #214b34;
    border-radius: 20px;
    font-size: 12px;
    font-weight: bold;
  }

  .tour-details-btn,
  .map-more-btn {
    border: none;
    background: #214b34;
    color: white;
    padding: 11px 18px;
    border-radius: 7px;
    cursor: pointer;
    font-weight: bold;
    margin-top: 12px;
  }

  .tour-details-btn:hover,
  .map-more-btn:hover {
    background: #326b49;
  }

  .tour-empty {
    grid-column: 1 / -1;
    text-align: center;
    padding: 30px;
    color: #68766d;
  }

  #map {
    width: 100%;
    height: 500px;
    min-height: 400px;
    border-radius: 12px;
    z-index: 1;
  }

  .cafe-map-icon {
    background: transparent;
    border: none;
  }

  .cafe-map-pin {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: white;
    border: 2px solid #245b3b;
    box-shadow: 0 3px 10px rgba(0,0,0,.25);
    font-size: 22px;
  }

  .map-popup {
    min-width: 190px;
    font-family: Arial, sans-serif;
  }

  .map-popup h3 {
    color: #214b34;
    margin: 0 0 7px;
    font-size: 17px;
  }

  .map-popup p {
    margin: 5px 0;
    line-height: 1.5;
    font-size: 13px;
  }

  .map-cafe-popup {
    min-width: 190px;
    font-family: Arial, sans-serif;
  }

  .map-cafe-popup h3 {
    color: #214b34;
    margin: 0 0 8px;
    font-size: 17px;
  }

  .map-cafe-popup p {
    margin: 5px 0;
    font-size: 13px;
    line-height: 1.5;
  }

  .map-cafe-popup a {
    color: #245b3b;
    font-weight: bold;
  }

  .modal {
    z-index: 9999;
    align-items: center;
    justify-content: center;
    padding: 20px;
    overflow-y: auto;
  }

  .modal-content {
    max-width: 750px;
    width: 100%;
    max-height: 90vh;
    overflow-y: auto;
  }

  .modal-content img {
    width: 100%;
    max-height: 350px;
    object-fit: cover;
  }

  @media (max-width: 600px) {
    .tour-place-image {
      height: 200px;
    }

    #map {
      height: 400px;
      min-height: 350px;
    }
  }
`;

document.head.appendChild(extraStyles);


// =============================================
// 6. ПОСТРОЕНИЕ КАРТОЧЕК ДОСТОПРИМЕЧАТЕЛЬНОСТЕЙ
// =============================================

function renderPlaces(list) {
  if (!placesContainer) return;

  if (list.length === 0) {
    placesContainer.innerHTML = `
      <div class="tour-empty">
        <h3>Ничего не найдено</h3>
        <p>Попробуй изменить поисковый запрос или категорию.</p>
      </div>
    `;

    return;
  }

  placesContainer.innerHTML = list.map(place => `
    <article class="tour-place-card">

      <img
        class="tour-place-image"
        src="${escapeHTML(place.image)}"
        alt="${escapeHTML(place.name)}"
        loading="lazy"
      >

      <div class="tour-place-content">

        <span class="tour-place-category">
          ${escapeHTML(place.categoryName)}
        </span>

        <h3>${escapeHTML(place.name)}</h3>

        <p>${escapeHTML(place.shortDescription)}</p>

        <button
          type="button"
          class="tour-details-btn"
          data-place-id="${escapeHTML(place.id)}"
        >
          Подробнее
        </button>

      </div>

    </article>
  `).join("");
}


// =============================================
// 7. ПОСТРОЕНИЕ КАРТОЧЕК КАФЕ
// =============================================

function renderCafes() {
  if (!cafesContainer) return;

  cafesContainer.innerHTML = cafes.map(cafe => `
    <article class="cafe-place-card">

      <div class="cafe-place-icon">
        ${escapeHTML(cafe.icon)}
      </div>

      <h3>${escapeHTML(cafe.name)}</h3>

      <div class="cafe-place-city">
        ${escapeHTML(cafe.city)} · ${escapeHTML(cafe.type)}
      </div>

      <p>${escapeHTML(cafe.description)}</p>

      <p class="cafe-place-address">
        📍 ${escapeHTML(cafe.address)}
      </p>

      <button
        type="button"
        class="cafe-map-button"
        data-cafe-id="${escapeHTML(cafe.id)}"
      >
        Показать на карте
      </button>

    </article>
  `).join("");
}


// =============================================
// 8. ПОИСК И ФИЛЬТРЫ
// =============================================

function filterPlaces() {
  const searchText = searchInput
    ? searchInput.value.toLocaleLowerCase("ru").trim()
    : "";

  const filteredPlaces = places.filter(place => {

    const matchesCategory =
      currentCategory === "all" ||
      place.category === currentCategory;

    const searchableText = [
      place.name,
      place.categoryName,
      place.shortDescription,
      place.description
    ].join(" ").toLocaleLowerCase("ru");

    const matchesSearch = searchableText.includes(searchText);

    return matchesCategory && matchesSearch;
  });

  renderPlaces(filteredPlaces);

  updatePlaceMarkers(filteredPlaces);
}


filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    currentCategory = button.dataset.category || "all";

    filterPlaces();

  });

});


if (searchInput) {
  searchInput.addEventListener("input", filterPlaces);
}


// =============================================
// 9. ОТКРЫТИЕ ПОДРОБНОГО ОПИСАНИЯ
// =============================================

function openPlaceDetails(placeId) {
  const place = places.find(item => item.id === placeId);

  if (!place || !modal) return;

  modalImage.src = place.image;
  modalImage.alt = place.name;

  modalTitle.textContent = place.name;

  modalDescription.textContent = place.description;

  modalHistory.textContent = place.history;

  modalActivities.textContent = place.activities;

  modalSeason.textContent = place.season;

  modal.style.display = "flex";

  modal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}


// =============================================
// 10. ЗАКРЫТИЕ МОДАЛЬНОГО ОКНА
// =============================================

function closeModal() {
  if (!modal) return;

  modal.style.display = "none";

  modal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}


if (closeModalButton) {
  closeModalButton.addEventListener("click", closeModal);
}


if (modal) {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeModal();
    }
  });
}


document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});


// =============================================
// 11. СОЗДАНИЕ МЕТОК ДОСТОПРИМЕЧАТЕЛЬНОСТЕЙ
// =============================================

function updatePlaceMarkers(list = places) {
  if (!map || !placeMarkersLayer) return;

  placeMarkersLayer.clearLayers();

  list.forEach(place => {

    const marker = L.marker(place.coordinates, {
      title: place.name
    });

    marker.bindPopup(`
      <div class="map-popup">

        <h3>${escapeHTML(place.name)}</h3>

        <p>
          ${escapeHTML(place.categoryName)}
        </p>

        <p>
          ${escapeHTML(place.shortDescription)}
        </p>

        <button
          type="button"
          class="map-more-btn"
          data-place-id="${escapeHTML(place.id)}"
        >
          Подробнее
        </button>

      </div>
    `);

    marker.on("popupopen", event => {
      const popup = event.popup.getElement();

      const button = popup?.querySelector(".map-more-btn");

      if (button) {
        button.addEventListener("click", () => {

          map.closePopup();

          openPlaceDetails(place.id);

        });
      }
    });

    marker.addTo(placeMarkersLayer);

  });
}


// =============================================
// 12. МЕТКИ КАФЕ
// =============================================

function createCafeMarkers() {
  if (!map || !cafeMarkersLayer) return;

  cafes.forEach(cafe => {

    const cafeIcon = L.divIcon({
      className: "cafe-map-icon",

      html: `
        <div class="cafe-map-pin">
          ${escapeHTML(cafe.icon)}
        </div>
      `,

      iconSize: [38, 38],

      iconAnchor: [19, 19],

      popupAnchor: [0, -18]
    });


    const marker = L.marker(cafe.coordinates, {
      icon: cafeIcon,
      title: cafe.name
    });


    const mapLink =
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(cafe.address + ", Кыргызстан");


    marker.bindPopup(`
      <div class="map-cafe-popup">

        <h3>
          ${escapeHTML(cafe.icon)}
          ${escapeHTML(cafe.name)}
        </h3>

        <p>${escapeHTML(cafe.city)}</p>

        <p>${escapeHTML(cafe.description)}</p>

        <p>
          📍 ${escapeHTML(cafe.address)}
        </p>

        <p>
          <a
            href="${escapeHTML(mapLink)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            Открыть в Google Maps
          </a>
        </p>

      </div>
    `);


    marker.addTo(cafeMarkersLayer);

    cafeMarkers.set(cafe.id, marker);

  });
}


// =============================================
// 13. ПОКАЗАТЬ ВСЕ МЕСТА НА КАРТЕ
// =============================================

function showAllPlacesOnMap() {
  if (!map) return;

  const allCoordinates = [
    ...places.map(place => place.coordinates),
    ...cafes.map(cafe => cafe.coordinates)
  ];

  if (showPlaceMarkers && placeMarkersLayer) {
    showPlaceMarkers.checked = true;
    map.addLayer(placeMarkersLayer);
  }

  if (showCafeMarkers && cafeMarkersLayer) {
    showCafeMarkers.checked = true;
    map.addLayer(cafeMarkersLayer);
  }

  const bounds = L.latLngBounds(allCoordinates);

  map.fitBounds(bounds, {
    padding: [40, 40],
    maxZoom: 7
  });
}


// =============================================
// 14. ПОКАЗАТЬ КАФЕ НА КАРТЕ
// =============================================

function showCafeOnMap(cafeId) {
  const cafe = cafes.find(item => item.id === cafeId);

  if (!cafe || !map) return;

  if (showCafeMarkers) {
    showCafeMarkers.checked = true;
  }

  map.addLayer(cafeMarkersLayer);

  const marker = cafeMarkers.get(cafeId);

  if (!marker) return;

  document.getElementById("map-section")
    ?.scrollIntoView({
      behavior: "smooth"
    });

  setTimeout(() => {

    map.invalidateSize();

    map.setView(cafe.coordinates, 15);

    marker.openPopup();

  }, 450);
}


// =============================================
// 15. КАРТА
// =============================================

function createMap() {
  const mapElement = document.getElementById("map");

  if (!mapElement) return;

  if (typeof L === "undefined") {

    console.error("Leaflet не загружен.");

    mapElement.innerHTML =
      "<p>Не удалось загрузить карту. Проверь интернет-соединение.</p>";

    return;
  }


  map = L.map("map", {
    scrollWheelZoom: false
  });


  map.setView([41.7, 74.8], 6);


  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {

    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',

    maxZoom: 19

  }).addTo(map);


  // Отдельные слои меток

  placeMarkersLayer = L.layerGroup().addTo(map);

  cafeMarkersLayer = L.layerGroup().addTo(map);


  // Добавляем все достопримечательности

  updatePlaceMarkers(places);


  // Добавляем все кафе

  createCafeMarkers();


  // Переключатель достопримечательностей

  if (showPlaceMarkers) {

    showPlaceMarkers.addEventListener("change", () => {

      if (showPlaceMarkers.checked) {
        map.addLayer(placeMarkersLayer);
      } else {
        map.removeLayer(placeMarkersLayer);
      }

    });

  }


  // Переключатель кафе

  if (showCafeMarkers) {

    showCafeMarkers.addEventListener("change", () => {

      if (showCafeMarkers.checked) {
        map.addLayer(cafeMarkersLayer);
      } else {
        map.removeLayer(cafeMarkersLayer);
      }

    });

  }


  // Показать всё

  if (showAllMapButton) {
    showAllMapButton.addEventListener("click", showAllPlacesOnMap);
  }


  showAllPlacesOnMap();


  setTimeout(() => {
    map.invalidateSize();
  }, 500);

}


// =============================================
// 16. ОБРАБОТЧИК КНОПОК «ПОДРОБНЕЕ»
// =============================================

// Работает для всех карточек достопримечательностей.
// Благодаря делегированию работает и после поиска,
// фильтрации и перерисовки карточек.

if (placesContainer) {

  placesContainer.addEventListener("click", event => {

    const button = event.target.closest(".tour-details-btn");

    if (!button) return;

    const placeId = button.dataset.placeId;

    openPlaceDetails(placeId);

  });

}


// =============================================
// 17. ОБРАБОТЧИК КНОПОК КАФЕ
// =============================================

document.addEventListener("click", event => {

  const cafeButton = event.target.closest("[data-cafe-id]");

  if (!cafeButton) return;

  showCafeOnMap(cafeButton.dataset.cafeId);

});


// =============================================
// 18. ЗАПУСК САЙТА
// =============================================

renderPlaces(places);

renderCafes();

createMap();


if (modal) {
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");
}
