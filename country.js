const API_URL = '/api/countries';


const countryName = new URLSearchParams(window.location.search)
    .get('name') || 'India';

const flagImage = document.querySelector('.country-details img');
const countryNameH1 = document.querySelector('.country-details h1');
const nativeName = document.querySelector('.native-name');
const population = document.querySelector('.population');
const region = document.querySelector('.region');
const subRegion = document.querySelector('.sub-region');
const capital = document.querySelector('.capital');
const topLevelDomain = document.querySelector('.top-level-domain');
const currencies = document.querySelector('.currencies');
const languages = document.querySelector('.languages');
const borderCountries = document.querySelector('.border-countries');

const sun = document.querySelector('.sun');
const themeSwitcher = document.querySelector('.moon');


// 1. FETCH COUNTRY DETAILS

async function fetchCountry() {
    try {

      
        const response = await fetch(
    `${API_URL}/names.common/${encodeURIComponent(countryName)}`
);

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.errors?.[0]?.message || 'Country not found'
            );
        }

        const country = result.data.objects[0];

        if (!country) {
            throw new Error('Country not found');
        }

        console.log('Country details:', country);

        renderCountry(country);

    } catch (error) {
        console.error('Failed to load country:', error);
        countryNameH1.innerText = 'Unable to load country';
    }
}


// 2. DISPLAY COUNTRY DETAILS

function renderCountry(country) {

    const name = country.names.common;

    flagImage.src =
       country.names.common === 'Abkhazia'
    ? 'https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_the_Republic_of_Abkhazia.svg'
    : country.flag?.url_svg || country.flag?.url_png || '';

    flagImage.alt = `${name} flag`;

    countryNameH1.innerText = name;

    population.innerText =
        country.population?.toLocaleString('en-IN') || 'N/A';

    region.innerText = country.region || 'N/A';

    subRegion.innerText = country.subregion || 'N/A';

    capital.innerText =
        country.capitals?.map(item => item.name).join(', ') || 'N/A';

    topLevelDomain.innerText =
        country.tld?.join(', ') || 'N/A';


    // Native name

    const nativeNames = country.names.native;

    nativeName.innerText = nativeNames
        ? Object.values(nativeNames)[0]?.common || name
        : name;


    // Currencies

    currencies.innerText = country.currencies
        ? Object.values(country.currencies)
            .map(currency => currency.name || currency.code)
            .filter(Boolean)
            .join(', ')
        : 'N/A';


    // Languages

    languages.innerText = country.languages
        ? Object.values(country.languages)
            .map(language =>
                typeof language === 'string'
                    ? language
                    : language.name || language.english_name
            )
            .filter(Boolean)
            .join(', ')
        : 'N/A';


    // Border countries

    fetchBorderCountries(country.borders || []);

}


// 3. FETCH BORDER COUNTRIES

async function fetchBorderCountries(borders) {

    if (borders.length === 0) {

        borderCountries.insertAdjacentText(
            'beforeend',
            'This country does not share borders with any other country'
        );

        return;
    }

    try {

        for (const border of borders) {

           const response = await fetch(
    `${API_URL}/codes.alpha_3/${border}`
);

            const result = await response.json();

            if (!response.ok) continue;

            const borderCountry = result.data.objects[0];

            if (!borderCountry) continue;

            const borderCountryTag = document.createElement('a');

            borderCountryTag.href =
                `country.html?name=${encodeURIComponent(
                    borderCountry.names.common
                )}`;

            borderCountryTag.innerHTML = `
                <span>${borderCountry.names.common}</span>
            `;

            borderCountries.append(borderCountryTag);

        }

    } catch (error) {
        console.error('Failed to load border countries:', error);
    }

}


// 4. DARK MODE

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

    document.body.classList.toggle(
        'dark-mode',
        savedTheme === 'dark'
    );

    updateThemeUI();

}


// 5. INITIALIZE

loadTheme();
fetchCountry();
