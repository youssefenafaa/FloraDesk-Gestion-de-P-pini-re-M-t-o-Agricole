import * as stockApi from './stockApi.js'

let data = []

let affichagePlanete = document.querySelector(".affichage--planete")

function affichage(plants) {
    document.querySelector(".affichage--planete").replaceChildren()

    plants.forEach(plant => {
        let containar = document.createElement("li")
        containar.classList.add('containarplant')

        let imageElements = document.createElement("img")
        imageElements.src = plant.image

        let idElelment = document.createElement("p")
        idElelment.textContent = plant.id

        let NameElelment = document.createElement("h4")
        NameElelment.textContent = plant.name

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

        let priceElelment = document.createElement("p")
        priceElelment.textContent = plant.price + "DH"


        let SupprimerCard = document.createElement("button")
        SupprimerCard.textContent = "Supprimer"
        SupprimerCard.setAttribute("data-id", plant.id)
        SupprimerCard.classList.add("ButSupprimer", "btn", "btn-danger")

        SupprimerCard.addEventListener("click", (e) => {
            plants = plants.filter((plant) => e.currentTarget.dataset.id !== plant.id)
            affichage(plants)
        })








        containar.append(imageElements, idElelment, NameElelment, scientificNameElelment, categoryElelment, expositionElelment, wateringElelment, quantityElelment, priceElelment, SupprimerCard)

        affichagePlanete.append(containar)
    });
}
async function init() {
    try {
        data = await stockApi.loadData()
        affichage(data)
    } catch (error) {
        console.error(error)
    }
}
init()





let btnAjouter = document.querySelector("#but-Ajouter");

let modalAjouter = new bootstrap.Modal(document.querySelector("#modalAjouter"));

btnAjouter.addEventListener("click", () => {
    modalAjouter.show();
});


let form = document.querySelector("#formAjouter")
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let plant = createteCard()
    try {
        let newPlant = await stockApi.AjouterPlant(plant)

        data.push(newPlant)

        affichage(data)

        form.reset()
        modalAjouter.hide()
    }
    catch (error) {
        console.error(error)
    }




})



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


