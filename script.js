
const places = [
  {
    name: "Иссык-Куль",
    category: "lake",
    categoryName: "Озеро",
    coords: [42.45, 77.25],
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900",
    short: "Одно из самых известных и красивых озёр Кыргызстана.",
    description: "Иссык-Куль — крупнейшее озеро Кыргызстана, окружённое величественными горами Тянь-Шаня. Его вода известна своей прозрачностью, а само озеро практически не замерзает зимой.",
    history: "Озеро находится на территории древнего Шёлкового пути. В его окрестностях сохранились следы древних поселений и исторических памятников.",
    activities: "Можно отдыхать на пляже, кататься на лодках, фотографировать горные пейзажи и исследовать окрестные ущелья.",
    season: "Лето — популярное время для отдыха у воды. Весна и осень подходят для спокойных прогулок."
  },
  {
    name: "Сон-Куль",
    category: "lake",
    categoryName: "Озеро",
    coords: [41.83, 75.15],
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
    short: "Высокогорное озеро среди просторных пастбищ.",
    description: "Сон-Куль — красивое высокогорное озеро, расположенное среди горных пастбищ. Здесь можно увидеть традиционные юрты и табуны лошадей.",
    history: "Местность издавна использовалась кочевниками как летнее пастбище для скота.",
    activities: "Можно познакомиться с жизнью пастухов, увидеть юрты, прогуляться по берегу и насладиться горными пейзажами.",
    season: "Лучше всего посещать летом, когда открыты горные дороги и пастбища."
  },
  {
    name: "Ала-Арча",
    category: "mountain",
    categoryName: "Горы",
    coords: [42.57, 74.48],
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
    short: "Национальный парк с высокими вершинами и лесами.",
    description: "Ала-Арча — национальный природный парк недалеко от Бишкека. Он известен горными вершинами, хвойными лесами, реками и красивыми ущельями.",
    history: "Территория получила статус национального парка в 1976 году для сохранения природных богатств.",
    activities: "Здесь можно гулять по оборудованным тропам, фотографировать природу и наблюдать за горными пейзажами.",
    season: "Парк красив в любое время года. Для прогулок особенно популярны весна, лето и начало осени."
  },
  {
    name: "Таш-Рабат",
    category: "history",
    categoryName: "История",
    coords: [40.82, 75.30],
    image: "https://cdn-1.aki.kg/127/.storage/ennews/images/Culture/002ed5d80f3f9decb4ab8334446a91b2.jpg",
    short: "Древний каменный караван-сарай на Шёлковом пути.",
    description: "Таш-Рабат — исторический памятник, расположенный в Нарынской области. Это каменное сооружение среди гор, которое привлекает любителей истории и путешествий.",
    history: "Таш-Рабат связывают с историей Великого Шёлкового пути. Он служил местом остановки путешественников и торговых караванов.",
    activities: "Можно осмотреть древнее сооружение, изучить его архитектуру и полюбоваться окружающими горами.",
    season: "Наиболее удобный период для посещения — лето и начало осени."
  },
  {
    name: "Ала-Куль",
    category: "lake",
    categoryName: "Озеро",
    coords: [42.32, 78.53],
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900",
    short: "Высокогорное озеро с удивительным цветом воды.",
    description: "Ала-Куль — горное озеро в районе Терскей Ала-Тоо. Оно известно ярким цветом воды и впечатляющими окружающими вершинами.",
    history: "Озеро сформировалось в горной местности и окружено ледниковыми ландшафтами.",
    activities: "Путешественники приезжают сюда ради горных маршрутов, красивых видов и фотографий.",
    season: "Летние месяцы обычно подходят для горных походов, но погода может быстро меняться."
  },
  {
    name: "Арсланбоб",
    category: "nature",
    categoryName: "Природа",
    coords: [41.33, 72.93],
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900",
    short: "Знаменитые ореховые леса и живописные водопады.",
    description: "Арсланбоб — известное природное место в Джалал-Абадской области. Оно славится своими ореховыми лесами, водопадами и зелёными горными склонами.",
    history: "Местные ореховые леса имеют большую природную и культурную ценность и известны далеко за пределами Кыргызстана.",
    activities: "Можно гулять по лесным тропам, посещать водопады и знакомиться с местной культурой.",
    season: "Весна и лето подходят для прогулок, а осенью особенно красивы ореховые леса."
  },
  {
    name: "Башня Бурана",
    category: "history",
    categoryName: "История",
    coords: [42.75, 75.25],
    image: "https://www.nationsonline.org/gallery/Kyrgyzstan/Burana-Tower-Chuy-Valley-Kyrgyzstan.jpg",
    short: "Историческая башня времён древнего города Баласагун.",
    description: "Башня Бурана — один из известных исторических памятников Кыргызстана. Она расположена недалеко от города Токмок.",
    history: "Башня является частью археологического комплекса древнего города Баласагун, который был важным центром средневековой эпохи.",
    activities: "Можно осмотреть башню, увидеть древние каменные изваяния и познакомиться с историей региона.",
    season: "Посещать комплекс удобно весной, летом и осенью."
  },
  {
    name: "Каракол",
    category: "mountain",
    categoryName: "Горы",
    coords: [42.49, 78.39],
    image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=900",
    short: "Горный город с красивой природой и богатой историей.",
    description: "Каракол — город на востоке Кыргызстана, известный близостью к горам Тянь-Шаня, ущельям и горнолыжным маршрутам.",
    history: "Город был основан в XIX веке и сохранил интересные исторические здания и культурные достопримечательности.",
    activities: "Можно посетить музеи, исследовать ущелья, прогуляться по городу и увидеть горные пейзажи.",
    season: "Летом популярны походы, а зимой — зимний отдых в горах."
  }
];

// ЭЛЕМЕНТЫ САЙТА

const container = document.getElementById("places-container");
const searchInput = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filter-btn");

const modal = document.getElementById("modal");
const closeModal = document.getElementById("close-modal");

let currentCategory = "all";

// СОЗДАНИЕ КАРТОЧЕК

function renderPlaces() {
  const searchText = searchInput.value.toLowerCase().trim();

  const filteredPlaces = places.filter(place => {
    const matchesCategory =
      currentCategory === "all" ||
      place.category === currentCategory;

    const matchesSearch =
      place.name.toLowerCase().includes(searchText) ||
      place.short.toLowerCase().includes(searchText) ||
      place.description.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  container.innerHTML = "";

  if (filteredPlaces.length === 0) {
    container.innerHTML =
      '<p class="no-results">Ничего не найдено. Попробуй другой запрос.</p>';
    return;
  }

  filteredPlaces.forEach(place => {
    const card = document.createElement("article");
    card.className = "place-card";

    const image = document.createElement("img");
    image.src = place.image;
    image.alt = place.name;
    image.loading = "lazy";

    const info = document.createElement("div");
    info.className = "place-info";

    const category = document.createElement("span");
    category.className = "place-category";
    category.textContent = place.categoryName;

    const title = document.createElement("h3");
    title.textContent = place.name;

    const description = document.createElement("p");
    description.textContent = place.short;

    const button = document.createElement("button");
    button.className = "details-btn";
    button.textContent = "Подробнее";

    button.addEventListener("click", () => {
      showInfo(place);
    });

    info.append(category, title, description, button);
    card.append(image, info);
    container.appendChild(card);
  });
}

// ПОДРОБНОЕ ОПИСАНИЕ

function showInfo(place) {
  document.getElementById("modal-image").src = place.image;
  document.getElementById("modal-image").alt = place.name;

  document.getElementById("modal-title").textContent = place.name;
  document.getElementById("modal-description").textContent = place.description;
  document.getElementById("modal-history").textContent = place.history;
  document.getElementById("modal-activities").textContent = place.activities;
  document.getElementById("modal-season").textContent = place.season;

  modal.classList.add("show");
  document.body.style.overflow = "hidden";
}

// ЗАКРЫТИЕ ОКНА

function hideModal() {
  modal.classList.remove("show");
  document.body.style.overflow = "";
}

closeModal.addEventListener("click", hideModal);

modal.addEventListener("click", event => {
  if (event.target === modal) {
    hideModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    hideModal();
  }
});

// ПОИСК

searchInput.addEventListener("input", renderPlaces);

// ФИЛЬТРЫ

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;

    filterButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    renderPlaces();
  });
});

// ИНТЕРАКТИВНАЯ КАРТА

const map = L.map("map").setView([41.5, 74.5], 7);

// Карта OpenStreetMap

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
  maxZoom: 19
}).addTo(map);

// Добавляем маркеры

places.forEach(place => {
  const marker = L.marker(place.coords).addTo(map);

  const popupContent = document.createElement("div");

  const popupTitle = document.createElement("strong");
  popupTitle.textContent = place.name;

  const popupText = document.createElement("p");
  popupText.textContent = place.short;

  const popupButton = document.createElement("button");
  popupButton.textContent = "Подробнее";
  popupButton.style.marginTop = "8px";
  popupButton.style.padding = "7px 12px";
  popupButton.style.cursor = "pointer";

  popupButton.addEventListener("click", () => {
    showInfo(place);
  });

  popupContent.append(
    popupTitle,
    popupText,
    popupButton
  );

  marker.bindPopup(popupContent);
});

// ПОКАЗЫВАЕМ КАРТОЧКИ

renderPlaces();

// ОБНОВЛЯЕМ РАЗМЕРЫ КАРТЫ

setTimeout(() => {
  map.invalidateSize();
}, 300);
