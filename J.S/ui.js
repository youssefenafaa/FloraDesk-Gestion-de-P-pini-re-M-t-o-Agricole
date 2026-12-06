import * as stockApi from './stockApi.js'
import * as city from './city.js'
import * as meteo from './meteoApi.js'
let originalData = []
let stcokData = []

let affichagePlanete = document.querySelector(".affichage--planete")

let errorContainer = document.querySelector("#error-container");
let btnRetry = document.querySelector("#btn-retry");

let erreurMeteo = document.querySelector("#erreur-meteo");
let retryMeteo = document.querySelector("#retry-meteo");

///fonction afichage tableau de bord
function afficherTableauBord(plants) {

    let totalReferences = plants.length;
    let totalStock = 0;
    let valeurStock = 0;

    plants.forEach(plant => {
        totalStock += Number(plant.quantity);
        valeurStock += Number(plant.quantity) * Number(plant.price);
    });

    document.querySelector(".card_1 h4 strong").textContent = totalReferences;

    document.querySelector(".card_2 h4 strong").textContent = totalStock;

    document.querySelector(".card_3 h4 strong").textContent = valeurStock + " DH";

}


////fonction pour cree et afficher les cards ////////////////
function affichage(plants) {
    document.querySelector(".affichage--planete").replaceChildren()

    if (plants.length === 0) {
    let message = document.createElement("p")
    message.textContent = "Aucune plante trouvée."
    message.classList.add("text-center", "text-muted")

    document.querySelector(".affichage--planete").append(message)
    return;
}

    plants.forEach(plant => {
        let containar = document.createElement("li")
        containar.classList.add('containarplant')

        let imageElements = document.createElement("img")
        imageElements.src = plant.image

        // let idElelment = document.createElement("p")
        // idElelment.textContent = plant.id

        let nameElelment = document.createElement("h4")
        nameElelment.textContent = plant.name

        let scientificNameElelment = document.createElement("p")
        scientificNameElelment.textContent = plant.scientificName

        let categoryElelment = document.createElement("p")
        categoryElelment.textContent = plant.category

        let expositionElelment = document.createElement("p")
        expositionElelment.textContent = plant.exposition

        let wateringElelment = document.createElement("p")
        wateringElelment.textContent = plant.watering

        let quantityElelment = document.createElement("p")
        quantityElelment.textContent = "quantity -> " + plant.quantity

        let stockCritique = document.createElement("span")

        if (plant.quantity <= 5) {
            stockCritique.textContent = "Stock critique"
            stockCritique.classList.add("badge", "bg-danger")
        }

        let priceElelment = document.createElement("p")
        priceElelment.textContent = plant.price + "DH"


        let supprimerCard = document.createElement("button")
        supprimerCard.textContent = "Supprimer"
        supprimerCard.setAttribute("data-id", plant.id)
        supprimerCard.classList.add("ButSupprimer", "btn", "btn-danger")


        let modifierCard = document.createElement("button")
        modifierCard.textContent = "Modifier"
        modifierCard.setAttribute("data-id", plant.id)
        modifierCard.classList.add("ButModifier", "btn", "btn-primary")

        /////////eventts sur les cards Modifier///////////
        modifierCard.addEventListener("click", async (e) => {

            // let id = e.currentTarget.dataset.id

            let { data } = await stockApi.getCard(e.currentTarget.dataset.id)

            document.querySelector("#plantId").value = data.id
            document.querySelector("#name").value = data.name
            document.querySelector("#scientificName").value = data.scientificName
            document.querySelector("#image").value = data.image
            document.querySelector("#category").value = data.category
            document.querySelector("#exposition").value = data.exposition
            document.querySelector("#watering").value = data.watering
            document.querySelector("#quantity").value = data.quantity
            document.querySelector("#price").value = data.price

            document.querySelector("#name").disabled = true
            document.querySelector("#scientificName").disabled = true
            document.querySelector("#image").disabled = true
            document.querySelector("#category").disabled = true

            document.querySelector("#butCree").textContent = "Modifer la plante"

            modalAjouter.show()

        })



        ///////////supprimer les cards////////////////////
        supprimerCard.addEventListener("click", async (e) => {

            let id = e.currentTarget.dataset.id;

            let confirmation = confirm("Êtes-vous sûr de vouloir supprimer cette plante ?");

            if (confirmation) {

                try {
                    await stockApi.supprimerPlant(id);

                    let data = await stockApi.loadData();

                    originalData = [...data];

                    appliqueFilter();

                }
                catch (error) {
                    console.error(error);
                }

            }

        });








        containar.append(imageElements, nameElelment, scientificNameElelment, categoryElelment, expositionElelment, wateringElelment, quantityElelment, stockCritique, priceElelment, modifierCard, supprimerCard)

        affichagePlanete.append(containar)
    });
}

///////////recupirer data ///////////
async function init() {
    try {

        let data = await stockApi.loadData();

        originalData = [...data];
        stcokData = [...data];

        errorContainer.classList.add("d-none");

        affichage(stcokData);
        afficherTableauBord(stcokData);

    } catch (error) {

        console.error(error);

        errorContainer.classList.remove("d-none");

    }
}
init();

btnRetry.addEventListener("click", () => {
    init();
});




let btnAjouter = document.querySelector("#but-Ajouter");

let modalAjouter = new bootstrap.Modal(document.querySelector("#modalAjouter"));

/////evenment Sur btn de form pour reteur a l etat initiale//////////////////
btnAjouter.addEventListener("click", () => {

    form.reset();

    document.querySelector("#plantId").value = "";

    document.querySelector("#butCree").textContent = "Ajouter la plante";
    document.querySelector("#name").disabled = false
document.querySelector("#scientificName").disabled = false
document.querySelector("#image").disabled = false
document.querySelector("#category").disabled = false

    modalAjouter.show();

});

///////////event sur form pour ajouter ou Modifier/////////

let form = document.querySelector("#formAjouter");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    if (!validation()) {
        return;
    }

    let id = document.querySelector("#plantId").value;

    let plant = createteCard();

    try {

        if (id === "") {

            // Ajouter
            await stockApi.ajouterPlant(plant);

        } else {

            // Modifier
            await stockApi.modifierData(id, plant);

        }


        let data = await stockApi.loadData()

        originalData = [...data]
        appliqueFilter()

        form.reset();

        document.querySelector("#butCree").textContent = "Ajouter la plante";

        modalAjouter.hide();

    } catch (error) {

        console.error(error);

    }

});



export function createteCard() {

    let card = {
        name: document.querySelector("#name").value,
        scientificName: document.querySelector("#scientificName").value,
        image: document.querySelector("#image").value,
        category: document.querySelector("#category").value,
        exposition: document.querySelector("#exposition").value,
        watering: document.querySelector("#watering").value,
        quantity: Number(document.querySelector("#quantity").value),
        price: Number(document.querySelector("#price").value),


    }
    return card

}



function validation() {

    let name = document.querySelector("#name").value.trim();
    let scientificName = document.querySelector("#scientificName").value.trim();
    let image = document.querySelector("#image").value.trim();
    let category = document.querySelector("#category").value.trim();
    let exposition = document.querySelector("#exposition").value.trim();
    let watering = document.querySelector("#watering").value.trim();
    let quantity = document.querySelector("#quantity").value;
    let price = document.querySelector("#price").value;

    let regexName = /^[a-zA-ZÀ-ÿ\s'-]+$/;
    let regexScientificName = /^[a-zA-ZÀ-ÿ\s'-]+$/;
    let regexImage = /^https?:\/\/[^\s]+$/;
    let regexText = /^[\p{L}\p{M}\d\s'’.,()/+-]+$/u;
    let regexQuantity = /^[1-9]\d*$/;
let regexPrice = /^\d+(\.\d+)?$/;;

    if (!regexName.test(name)) {
        alert("Nom invalide");
        return false;
    }

    if (!regexScientificName.test(scientificName)) {
        alert("Scientific name invalide");
        return false;
    }

    if (image !== "" && !regexImage.test(image)) {
        alert("Image URL invalide");
        return false;
    }

    if (!regexText.test(category)) {
        alert("Category invalide");
        return false;
    }

    if (!regexText.test(exposition)) {
        alert("Exposition invalide");
        return false;
    }

    if (!regexText.test(watering)) {
        alert("Watering invalide");
        return false;
    }

    if (!regexQuantity.test(quantity)) {
        alert("Quantity invalide");
        return false;
    }

    if (!regexPrice.test(price)) {
        alert("Price invalide");
        return false;
    }

    return true;
}


//////////////////filtrage et recherche//////////////
let inputRecherche = document.querySelector("#recherche")
let inputFilter = document.querySelector("#selec-categorie")
// console.log(inputFilter)

function appliqueFilter() {
    let recherche = inputRecherche.value.trim().toLowerCase()
    let categorie = inputFilter.value
    stcokData = originalData.filter(plant => {
        let matchName = plant.name.toLowerCase().includes(recherche)
        let matchCategory = categorie === "" || plant.category === categorie
        return matchName && matchCategory
    })
    sortPlants()
}

inputRecherche.addEventListener("input", appliqueFilter)
inputFilter.addEventListener("change", appliqueFilter)


///////////////Sort////////////////

let divSelectSort = document.querySelector("#divSelectSort")

const VALUE_OPTION_SORT = {
    nameCr: "name-cr",
    nameDecr: "name-decr",
    prixCro: "prix-cr",
    prixDec: "prix-decr",
    stockCr: "stock-cr",
    stockDec: "stock-decr"

}

function afficherSelectSort() {

    divSelectSort.innerHTML =
        `   <select name="" id="select-sort" class="form-select ">
                    <option value="">Trie par : Nom A-Z</option>
                    <option value="${VALUE_OPTION_SORT.nameCr}">Nom(A-Z)</option>
                    <option value="${VALUE_OPTION_SORT.nameDecr}">Nom(Z-A)</option>
                    <option value="${VALUE_OPTION_SORT.prixCro}">Prix croissants</option>
                    <option value="${VALUE_OPTION_SORT.prixDec}">Prix decroissant</option>
                    <option value="${VALUE_OPTION_SORT.stockCr}">Stock croissants</option>
                    <option value="${VALUE_OPTION_SORT.stockDec}">Stock decroissant</option>

                </select>`

}
afficherSelectSort()

const selectSort = document.querySelector("#select-sort")

function sortPlants() {
    const valueSelectSort = selectSort.value

    switch (valueSelectSort) {
        case VALUE_OPTION_SORT.nameCr:
            stcokData.sort((a, b) => a.name.localeCompare(b.name))
            affichage(stcokData)
            afficherTableauBord(stcokData)
            break;

        case VALUE_OPTION_SORT.nameDecr:
            stcokData.sort((a, b) => b.name.localeCompare(a.name))
            affichage(stcokData)
            afficherTableauBord(stcokData)
            break;

        case VALUE_OPTION_SORT.prixCro:
            stcokData.sort((a, b) => a.price - b.price)
            break;

        case VALUE_OPTION_SORT.prixDec:
            stcokData.sort((a, b) => b.price - a.price)
            break;

        case VALUE_OPTION_SORT.stockCr:
            stcokData.sort((a, b) => a.quantity - b.quantity)
            break;

        case VALUE_OPTION_SORT.stockDec:
            stcokData.sort((a, b) => b.quantity - a.quantity)
            break;

    }
    affichage(stcokData)
    afficherTableauBord(originalData)

}
selectSort.addEventListener("change", sortPlants)


let dataCities = document.querySelector("#dataCities");

// Afficher les villes dans select //
function afficherCity() {

    city.cities.forEach((ville) => {

        const option = document.createElement("option");

        option.value = ville.city;
        option.textContent = ville.city;

        dataCities.appendChild(option);
    });
}

afficherCity();


// Bouton ajouter ville //
let butAjouterCity = document.querySelector("#but-Ajouter-city");

butAjouterCity.addEventListener("click", async () => {


    let valueInputCityList = dataCities.value;

    // Chercher l'objet de cette ville //
    const villeSelect = city.cities.find((ville) => {
        return ville.city === valueInputCityList;
    });

    if (!villeSelect) {
        alert("Ville introuvable");
        return;
    }

    try {

        //  Récupérer latitude et longitude ///
        const latitudeValue = villeSelect.lat;
        const longitudeValue = villeSelect.long;

        //  Appeler API météo //
        const data = await meteo.getWeather(latitudeValue, longitudeValue);

        // Afficher les résultats//
        afficherMeteo(data, villeSelect);

        erreurMeteo.classList.add("d-none");

    } catch (error) {
        console.error(error);
        erreurMeteo.classList.remove("d-none");
    }

});

retryMeteo.addEventListener("click", () => {
    butAjouterCity.click();
});

// Fonction affichage météo ///
function afficherMeteo(data, ville) {

    document.querySelector(".main_Meteo h6").textContent = ville.city;

    document.querySelector(".affichage--temperature h6").textContent = data.current.temperature_2m + " °C"

    document.querySelector(".affichage--vent h6").textContent = data.current.wind_speed_10m + " km/h"

    document.querySelector(".affichage--precipilitations h6").textContent = data.current.precipitation + " mm"

    if (data.current.precipitation > 0) {
        document.querySelector(".affichage--risquePluis h6").textContent = "Précipitations en cours"
    } else {
        document.querySelector(".affichage--risquePluis h6").textContent = "Pas de précipitations actuellement"
    }
}


///but Reset//
let btnResetMeteo = document.querySelector("#but-reset-meteo");

btnResetMeteo.addEventListener("click", () => {

    dataCities.value = "";

    document.querySelector(".main_Meteo h6").textContent = "";

    document.querySelector(".affichage--temperature h6").textContent = "";
    document.querySelector(".affichage--vent h6").textContent = "";
    document.querySelector(".affichage--precipilitations h6").textContent = "";
    document.querySelector(".affichage--risquePluis h6").textContent = "";

});