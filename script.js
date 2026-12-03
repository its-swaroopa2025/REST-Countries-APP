

const API_URL = '/api/countries';
const filterByRegion = document.querySelector('.filter-by-region');
const countriesContainer = document.querySelector('.countries-container');
const searchInput = document.querySelector('.search-container input');
const themeSwitcher = document.querySelector('.moon');
const sun = document.querySelector('.sun');

let allCountriesData = [];

// 1. Fetch all countries (v5 returns up to 100 per request)
async function fetchCountries() {
    try {
        let offset = 0;
        let hasMore = true;

        while (hasMore) {
        const response = await fetch(
    `${API_URL}?limit=100&offset=${offset}`
);  




            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.errors?.[0]?.message || 'API request failed');
            }

            allCountriesData.push(...result.data.objects);

            hasMore = result.data.meta.more;
            offset += 100;
        }

        applyFilters();
    } catch (error) {
        console.error('Error fetching countries:', error);
        countriesContainer.innerHTML = '<p>Unable to load countries. Check the console.</p>';
    }
}

// 2. Render country cards
function renderCountries(data) {
    countriesContainer.innerHTML = '';

    if (data.length === 0) {
        countriesContainer.innerHTML =
            '<p class="not-found">Oops! No countries found 🌍</p>';
        return;
    }

    data.forEach(country => {
        const countryCard = document.createElement('a');
        countryCard.classList.add('country-card');

        const name = country.names?.common || 'Unknown';
        const flag = country.names.common === 'Abkhazia'
    ? 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Flag_of_the_Republic_of_Abkhazia.svg'
    : country.flag?.url_svg || country.flag?.url_png || '';
        const capital = country.capitals?.[0]?.name || 'No Capital';

        countryCard.href = `country.html?name=${encodeURIComponent(name)}`;

        countryCard.innerHTML = `
            <img src="${flag}" alt="${name}">
            <div class="card-text">
                <h3 class="card-title">${name}</h3>
                <p><b>Population:</b> ${country.population?.toLocaleString('en-IN') ?? 'N/A'}</p>
                <p><b>Region:</b> ${country.region || 'N/A'}</p>
                <p><b>Capital:</b> ${capital}</p>
            </div>
        `;

        countriesContainer.append(countryCard);
    });
}

// 3. Apply search and region filters together
function applyFilters() {
    const searchValue = searchInput.value.trim().toLowerCase();
    const selectedRegion = filterByRegion.value;

    const filteredCountries = allCountriesData.filter(country => {
        const countryName = country.names?.common?.toLowerCase() || '';

        const matchesSearch = countryName.includes(searchValue);

        const matchesRegion =
            !selectedRegion || country.region === selectedRegion;

        return matchesSearch && matchesRegion;
    });

    renderCountries(filteredCountries);
}

// 4. Search event
searchInput.addEventListener('input', applyFilters);

// 5. Region filter event
filterByRegion.addEventListener('change', applyFilters);

// 6. Dark mode
function updateThemeUI() {
    const isDark = document.body.classList.contains('dark-mode');

    sun.style.display = isDark ? 'block' : 'none';
    themeSwitcher.style.display = isDark ? 'none' : 'block';

    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

themeSwitcher.addEventListener('click', () => {
    document.body.classList.add('dark-mode');
    updateThemeUI();
});

sun.addEventListener('click', () => {
    document.body.classList.remove('dark-mode');
    updateThemeUI();
});

function loadTheme() {
    const savedTheme = localStorage.getItem('theme');

    document.body.classList.toggle('dark-mode', savedTheme === 'dark');
    updateThemeUI();
}

loadTheme();
fetchCountries();

