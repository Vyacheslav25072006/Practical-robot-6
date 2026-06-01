// --- 1. БАЗА ДАНИХ ІГОР (ОБ'ЄКТНА СТРУКТУРА) ---
const gamesDatabase = [
    {
        id: 1,
        title: "Elden Ring: Shadow",
        genre: "RPG",
        description: "Досліджуйте Землі Тіней, відкриваючи таємниці та долаючи небезпечних босів у новому епічному доповненні.",
        price: "39.99$",
        icon: "⚔️",
        inStock: true
    },
    {
        id: 2,
        title: "Cyberpunk 2077",
        genre: "Action",
        description: "Пригодницька рольова гра в мегаполісі Найт-Сіті, де ви граєте за кібернетичного найманця.",
        price: "29.99$",
        icon: "🤖",
        inStock: true
    },
    {
        id: 3,
        title: "Resident Evil Code: V",
        genre: "Horror",
        description: "Класичний сурвайвал-хоррор у сучасному переосмисленні. Виживайте в ізольованому комплексі антарктичної бази.",
        price: "49.99$",
        icon: "☣️",
        inStock: true
    },
    {
        id: 4,
        title: "Outlast: Trials Mod",
        genre: "Horror",
        description: "Випробуйте свої нерви разом із друзями в експериментальних застінках корпорації Меркоф.",
        price: "Очікується",
        icon: "📹",
        inStock: false
    }
];

// --- 2. РЕНДЕРИНГ ІГОР З ФІЛЬТРАЦІЄЮ ---
function displayGames(filterGenre = "all", searchQuery = "") {
    const container = document.getElementById('games-container');
    if (!container) return;

    container.innerHTML = "";

    // Фільтруємо масив
    const filteredGames = gamesDatabase.filter(game => {
        const matchesGenre = (filterGenre === "all" || game.genre === filterGenre);
        const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesGenre && matchesSearch;
    });

    if (filteredGames.length === 0) {
        container.innerHTML = `<p style="color: #9ca3af; padding: 20px;">Ігор не знайдено за вашим запитом.</p>`;
        return;
    }

    // Генеруємо картки
    filteredGames.forEach(game => {
        const card = document.createElement('div');
        card.classList.add('game-card');
        if (!game.inStock) card.classList.add('unavailable');

        card.innerHTML = `
            <div>
                <div class="card-preview-box">${game.icon}</div>
                <div class="card-info">
                    <span class="game-genre">${game.genre}</span>
                    <h3>${game.title}</h3>
                    <p>${game.description}</p>
                </div>
            </div>
            <div class="card-action">
                <div class="game-price">${game.price}</div>
                <button class="buy-btn" ${game.inStock ? "" : "disabled"}>
                    ${game.inStock ? "Придбати" : "Немає"}
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

// --- 3. НАВІГАЦІЯ ТА ПОШУК ---
function setupInterface() {
    const burgerBtn = document.getElementById('burger-btn');
    const mainNav = document.getElementById('main-nav');
    const submenuParent = document.getElementById('submenu-parent');
    const submenuLink = document.getElementById('submenu-link');
    const searchInput = document.getElementById('game-search');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // Бургер меню
    burgerBtn.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        burgerBtn.classList.toggle('active');
        burgerBtn.setAttribute('aria-expanded', isOpen);
    });

    // Меню жанрів на мобілках
    submenuLink.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            const isOpen = submenuParent.classList.toggle('submenu-open');
            submenuLink.setAttribute('aria-expanded', isOpen);
        }
    });

    // Живий пошук (запуск фільтрації при введенні тексту)
    searchInput.addEventListener('input', (e) => {
        const activeFilterBtn = document.querySelector('.filter-btn.active');
        const activeGenre = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : "all";
        displayGames(activeGenre, e.target.value);
    });

    // Кліки по фільтрах (Всі / Action / RPG / Horror)
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const genre = btn.getAttribute('data-filter');
            displayGames(genre, searchInput.value);
        });
    });

    // Обробка вибору жанру з випадаючого меню навігації
    const genreLinks = document.querySelectorAll('.submenu a');
    genreLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const genre = link.getAttribute('data-genre');
            
            // Синхронізуємо кнопку-фільтр на сторінці
            filterButtons.forEach(b => {
                if(b.getAttribute('data-filter') === genre) b.classList.add('active');
                else b.classList.remove('active');
            });

            displayGames(genre, searchInput.value);
            
            // Закриваємо мобільне меню, якщо воно відкрите
            mainNav.classList.remove('open');
            burgerBtn.classList.remove('active');
        });
    });
}

// Запуск додатку
document.addEventListener('DOMContentLoaded', () => {
    displayGames();
    setupInterface();
});