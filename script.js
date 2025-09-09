// la sectin des informations

let infos = document.querySelector("section")  

// creation des div 

var capitalDiv = document.createElement('div'); 
var flagDiv = document.createElement('div'); 
var countryDiv = document.createElement('div'); 
var continentDiv = document.createElement('div');  

function search(){     
    let textCountry = document.querySelector(".text").value     
    countryDiv.innerHTML = `<span>pays</span><br><p>${textCountry}</p>` 
 
    let url = "https://restcountries.com/v3.1/name/"+ textCountry;  

// Recuperation du lien

    fetch(url) 
    .then(response => 
        response.json()      
        .then(data => {       
            const Country = data[0];     
            const capital = Country.capital;     
            const continent = Country.continents;     
            const flag = Country.flags.svg;      

            capitalDiv.innerHTML = `<span>capitale</span><br><p>${capital}</p>` 
            continentDiv.innerHTML = `<span>continent</span><br><p>${continent}</p>` 
            flagDiv.innerHTML = `<span>drapeau</span><br><img src="${flag}">`       

            infos.appendChild(countryDiv)     
            infos.appendChild(continentDiv)       
            infos.appendChild(capitalDiv)        
            infos.appendChild(flagDiv)       
        })) 
}