document.addEventListener("DOMContentLoaded", () => {
    const search = document.querySelector(".search");
    const resultDiv = document.getElementById("result");

    async function searchCountry() {
        const searchInput = document
            .getElementById("searchInput")
            .value
            .trim()
            .toLowerCase();

        if (!searchInput) {
            alert("Please enter a country name");
            return;
        }

        try {
            const response = await fetch("countries.json");

            if (!response.ok) {
                throw new Error("countries.json not found");
            }

            const data = await response.json();

            const country = data.find(c =>
                c.name.common.toLowerCase().includes(searchInput)
            );
            

            if (!country) {
                resultDiv.innerHTML = "<h2>Country not found</h2>";
                resultDiv.classList.remove("hidden");
                return;
            }

            console.log(country);

            // Get flag URL
            let flagUrl = "";

            if (country.flags && country.flags.png) {
                flagUrl = country.flags.png;
            } else if (country.cca2) {
                flagUrl = `https://flagcdn.com/w320/${country.cca2.toLowerCase()}.png`;
            }

            const currencies = country.currencies
                ? Object.values(country.currencies)
                      .map(c => `${c.name} (${c.symbol || ""})`)
                      .join(", ")
                : "N/A";

            const languages = country.languages
                ? Object.values(country.languages).join(", ")
                : "N/A";

          resultDiv.innerHTML = `
    ${flagUrl ? `<img src="${flagUrl}" alt="${country.name.common}" width="200">` : "<p>No Flag Available</p>"}

    <h2>${country.name.common}</h2>

    <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : "N/A"}</p>

    <p><strong>Population:</strong> ${
        country.population
            ? country.population.toLocaleString()
            : "N/A"
    }</p>

    <p><strong>Region:</strong> ${country.region || "N/A"}</p>

    <p><strong>Currency:</strong> ${currencies}</p>

    <p><strong>Languages:</strong> ${languages}</p>
`;
            resultDiv.classList.remove("hidden");

        } catch (err) { 
            console.error(err);
            resultDiv.innerHTML = `<h2>${err.message}</h2>`;
            resultDiv.classList.remove("hidden");
        }
    }

    search.addEventListener("click", searchCountry);

    document.getElementById("searchInput").addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            searchCountry();
        }
    });
});
