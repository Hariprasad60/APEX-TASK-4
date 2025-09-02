const watches = [
    { id: 1, name: "Submariner Date", category: "Dive", price: 14500, rating: 4.8, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:GcQAWElpk7houc_3plGGH0ZFsX8KdOpbfhnr_g&s", buyLink: "https://www.jomashop.com/rolex-submariner-date-m126610lv-0002.html" },
    { id: 2, name: "Daytona Cosmograph", category: "Sport", price: 35000, rating: 4.9, image: "https://www.simoneventuresindia.com/wp-content/uploads/2024/05/m126508-0003_drp-upright-bba-with-shadow.webp", buyLink: "https://www.chrono24.com/rolex/cosmograph-daytona--mod22.htm" },
    { id: 3, name: "Datejust 41", category: "Classic", price: 12500, rating: 4.7, image: "https://www.horando.de/cdn/shop/files/00001-274-removebg.png?v=1738242977&width=900", buyLink: "https://www.jomashop.com/rolex-datejust-41-m126334-0002.html" },
    { id: 4, name: "GMT-Master II", category: "Sport", price: 18000, rating: 4.6, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:GcR3JEAKoEmw-TmeH_QQ3A-4C8FTw7Bz76aXhA&s", buyLink: "https://www.watchbox.com/shop/pre-owned-rolex-gmt-master-ii-126710blro.html" },
    { id: 5, name: "Sky-Dweller", category: "Classic", price: 40000, rating: 4.9, image: "https://timeavenue.com/wp-content/uploads/2025/05/m336934-0001.webp", buyLink: "https://www.jomashop.com/rolex-sky-dweller-m336934-0002.html" },
    { id: 6, name: "Explorer II", category: "Sport", price: 11000, rating: 4.5, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:GcQd6x0Dndk20YLC79sW0P43L0opf5JJ47pT2_n13Sbb9nuQn9LngU-aCgOgUDdDMOqqVTo&usqp=CAU", buyLink: "https://www.chrono24.com/rolex/explorer-ii--mod24.htm" },
    { id: 7, name: "Oyster Perpetual", category: "Classic", price: 6500, rating: 4.4, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:GcSAx2UUHxNOU9QGrGhLepHllIsTEpBrbx8YFQ&s", buyLink: "https://www.jomashop.com/rolex-oyster-perpetual-m124300-0001.html" },
    { id: 8, name: "Yacht-Master 40", category: "Sport", price: 22000, rating: 4.7, image: "https://timeavenue.com/wp-content/uploads/2025/05/m126655-0002.webp", buyLink: "https://www.watchbox.com/shop/pre-owned-rolex-yacht-master-126622.html" },
    { id: 9, name: "Sea-Dweller", category: "Dive", price: 16500, rating: 4.8, image: "https://www.simoneventuresindia.com/wp-content/uploads/2025/04/m126603-0001-featured-image.webp", buyLink: "https://www.jomashop.com/rolex-sea-dweller-m126600-0002.html" },
    { id: 10, name: "Milgauss", category: "Classic", price: 9500, rating: 4.3, image: "https://images-cdn.ubuy.co.in/65434fc3866a0b5ecf0a2e24-rolex-milgauss-black-dial-40mm-men-39-s.jpg", buyLink: "https://www.chrono24.com/rolex/milgauss--mod20.htm" },
    { id: 11, name: "Air-King", category: "Sport", price: 8500, rating: 4.4, image: "https://timeavenue.com/wp-content/uploads/2025/05/m126900-0001.webp", buyLink: "https://www.jomashop.com/rolex-air-king-m126900-0001.html" },
    { id: 12, name: "Pearlmaster", category: "Limited Edition", price: 60000, rating: 5.0, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:GcRbTk9Yhg_ZOy27guRoWzoYKq2LfL095UauttwKB7zKkX1r7MSfbTkY7d8lyBI5xuwJTKY&usqp=CAU", buyLink: "https://www.chrono24.com/rolex/pearlmaster--mod25.htm" },
    { id: 13, name: "Cellini Moonphase", category: "Classic", price: 28000, rating: 4.9, image: "https://img.chrono24.com/images/uhren/31654048-8cmpudbpf629zyeza4cpck4u-ExtraLarge.jpg", buyLink: "https://www.chrono24.com/rolex/cellini-moonphase--mod50535.htm" },
    { id: 14, name: "Submariner", category: "Dive", price: 13000, rating: 4.7, image: "https://timeavenue.com/wp-content/uploads/2025/05/m126613lb-0002-1.webp", buyLink: "https://www.jomashop.com/rolex-submariner-m124060-0001.html" },
    { id: 15, name: "Day-Date 40", category: "Classic", price: 38000, rating: 4.9, image: "https://www.kamalwatch.com/cdn/shop/files/m228239-0076-drp-upright-bba-with-shadow.png?v=1724411759", buyLink: "https://www.watchbox.com/shop/pre-owned-rolex-day-date-228239.html" },
    { id: 16, name: "Lady-Datejust", category: "Classic", price: 11500, rating: 4.6, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:GcTVWFT4iQr5aMpEDgM1Mu1RLQCXPIho8wyGow&s", buyLink: "https://www.jomashop.com/rolex-lady-datejust-m278240-0012.html" },
    { id: 17, name: "Yacht-Master II", category: "Sport", price: 25000, rating: 4.8, image: "https://wristaficionado.com/cdn/shop/files/rolex-yacht-master-ii-116688-yellow-gold-white-dial-2009-rolex-40394783129844.jpg?v=1706653264", buyLink: "https://www.chrono24.com/rolex/yacht-master-ii--mod116680.htm" },
    { id: 18, name: "Deepsea", category: "Dive", price: 19000, rating: 4.7, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:GcSWOJSJL_PpgZauowtqqfmfEa2sFdA1hY9MZQ&s", buyLink: "https://www.jomashop.com/rolex-deepsea-m136660-0004.html" },
    { id: 19, name: "Datejust 36", category: "Classic", price: 10500, rating: 4.6, image: "https://timeavenue.com/wp-content/uploads/2025/05/m126234-0051.webp", buyLink: "https://www.jomashop.com/rolex-datejust-36-m126200-0020.html" },
    { id: 20, name: "Daytona Platinum", category: "Limited Edition", price: 75000, rating: 5.0, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:GcSSP7nFkyIwbcipKl0Cs33c8ydR0XHBDkftUQ&s", buyLink: "https://www.chrono24.com/rolex/cosmograph-daytona--mod22.htm#platinum" }
];

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    document.body.classList.toggle('light');
    if (document.body.classList.contains('dark')) {
        themeIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>';
    } else {
        themeIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>';
    }
});

// Render Watch Cards
function renderWatches(watchesToRender) {
    const watchGrid = document.getElementById('watch-grid');
    watchGrid.innerHTML = ''; // Clear grid
    const fragment = document.createDocumentFragment();
    watchesToRender.forEach(watch => {
        const card = document.createElement('div');
        card.className = 'watch-card p-6 text-center';
        const stars = '★'.repeat(Math.floor(watch.rating)) + (watch.rating % 1 >= 0.5 ? '½' : '');
        card.innerHTML = `
            <img src="${watch.image}" alt="${watch.name}" class="w-full h-56 object-cover rounded-lg mb-4">
            <h3 class="text-2xl font-bold text-white font-['Cinzel']">${watch.name}</h3>
            <p class="text-yellow-400 mt-2">$${watch.price.toLocaleString()}</p>
            <p class="text-yellow-400 mt-1">${stars}</p>
            <div class="mt-6 flex justify-center gap-4">
                <a href="${watch.buyLink || '#'}" target="_blank" class="btn-premium px-6 py-3">Buy Now</a>
                <a href="#" class="btn-secondary px-6 py-3">Details</a>
            </div>
        `;
        fragment.appendChild(card);
    });
    watchGrid.appendChild(fragment);
}

// Filter and Sort Logic
function filterAndSortWatches() {
    let filteredWatches = [...watches];
    const category = document.getElementById('category-filter').value;
    const priceRange = document.getElementById('price-filter').value;
    const rating = document.getElementById('rating-filter').value;
    const sort = document.getElementById('sort').value;

    if (category !== 'all') {
        filteredWatches = filteredWatches.filter(watch => watch.category === category);
    }

    if (priceRange !== 'all') {
        const [min, max] = priceRange.split('-').map(Number);
        filteredWatches = filteredWatches.filter(watch => 
            max ? watch.price >= min && watch.price <= max : watch.price >= min
        );
    }

    if (rating !== 'all') {
        filteredWatches = filteredWatches.filter(watch => watch.rating >= parseFloat(rating));
    }

    filteredWatches.sort((a, b) => {
        if (sort === 'price-asc') return a.price - b.price;
        if (sort === 'price-desc') return b.price - a.price;
        if (sort === 'rating') return b.rating - a.rating;
        return b.id - a.id; // Default: latest (higher ID first)
    });

    renderWatches(filteredWatches);
}

// Event Listeners for Filters and Sort
function setupEventListeners() {
    const filters = ['category-filter', 'price-filter', 'rating-filter', 'sort'];
    filters.forEach(id => {
        const element = document.getElementById(id);
        element.removeEventListener('change', filterAndSortWatches); // Prevent duplicate listeners
        element.addEventListener('change', filterAndSortWatches);
    });
}

// Hide Loader When Page Loads
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 700);
    setupEventListeners();
    renderWatches(watches);
});