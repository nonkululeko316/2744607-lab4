document.addEventListener('DOMContentLoaded', function(){
    const searchButton = document.getElementById('search-btn');
    const countryIn = document.getElementById('country-input');

    searchButton.addEventListener('click', () => {
        const country = document.getElementById('country-input').value;
        searchCountry(country);
    })

    countryIn.addEventListener("keydown", (e) =>{
        if(e.key === "Enter"){
            const country = countryIn.value;
            searchCountry(country);
        }
    })
    async function searchCountry(countryName) {
        const url = `https://restcountries.com/v3.1/name/${countryName}?fullText=true`
     
        try {
            if(!countryName){
                throw new Error("Enter country name")
            }
            // Show loading spinner
            const spinner = document.getElementById('loading-spinner');
            spinner.style.display == 'block';
            
            const borders = document.getElementById('bordering-countries');
            // Fetch country data
            
            const response = await fetch(url);
            if(!response.ok){
                throw new Error(`Response status:${response.status}`)
            };
            const data = await response.json();
            
            if(!data.length){
                throw new Error("Country not found");
            }
            const country = data[0];
            // Update DOM
            document.getElementById('country-info').innerHTML = `
            <h2>${country.name.common}</h2>
            <p><strong>Capital:</strong> ${country.capital[0]}</p>
            <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
            <p><strong>Region:</strong> ${country.region}</p>
            <img src="${country.flags.svg}" alt="${country.name.common} flag" width ="300">`;
            
            // Fetch bordering countries
            const borderContainer = document.getElementById('bordering-countries');
            borderContainer.innerHTML ='';
            const borderCodes = country.borders;
            if(!borderCodes){
                borderContainer.innerHTML = '<p>No bordering countries</p>';
            }else{
                for(const code of borderCodes){
                    const response = await fetch(` https://restcountries.com/v3.1/alpha/${code}`);
                    if(!response.ok){
                        console.error("Failed to fetch border country");
                        continue;
                    }
                    const data = await response.json();
                    const borderCountry = data[0];

                    borderContainer.innerHTML += `<p>${borderCountry.name.common}</p>
                    <img src="${borderCountry.flags.svg}" alt="${borderCountry.name.common} flag" width ="150">`;
                }
            }
        
            // Update bordering countries section

        } catch (error) {
            // Show error message
            document.getElementById('country-info').innerHTML = `<p class="error">${error.message}</p>`
        } finally {
            // Hide loading spinner
            spinner.style.display = 'none';
            
        }
}

});