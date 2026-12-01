import * as stockApi from './stockApi.js'

let data = []

let affichagePlanete = document.querySelector(".affichage--planete")

let modalAjouter = new bootstrap.Modal(document.querySelector("#modalAjouter"));


// console.log(ButModifier)
let butCree = document.querySelector("#butCree")
let butEnregesterModifi = document.querySelector("#butEnregesterModifi")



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

        let ModifierCard = document.createElement("button")
        ModifierCard.textContent = "Modifier"
        ModifierCard.setAttribute("data-id", plant.id)
        ModifierCard.classList.add("ButModifier", "btn", "btn-primary")
       
        
        ModifierCard.addEventListener("click",async (e) => {
         butCree.classList.add("hiden")
        butEnregesterModifi.classList.remove("hiden")
        let {data}=await stockApi.GetCard(e.currentTarget.dataset.id)
        butEnregesterModifi.setAttribute("data-id",data.id)
        document.querySelector("#name").value=data.name
        document.querySelector("#scientificName").value=data.scientificName
        document.querySelector("#image").value=data.image
        document.querySelector("#category").value=data.category
        document.querySelector("#exposition").value=data.exposition
        document.querySelector("#watering").value=data.watering
        document.querySelector("#quantity").value=data.quantity
          document.querySelector("#price").value=data.price
      
        modalAjouter.show()

    })



  

        SupprimerCard.addEventListener("click", async (e) => {
            let id = e.currentTarget.dataset.id
            try {
                await stockApi.SupprimerPlant(id)
                data = data.filter((plant) => plant.id !== id)
                affichage(data)
            }
            catch (error) {
                console.error(error)
            }

        })








        containar.append(imageElements, idElelment, NameElelment, scientificNameElelment, categoryElelment, expositionElelment, wateringElelment, quantityElelment, priceElelment, ModifierCard, SupprimerCard)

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


document.querySelector("#formAjouter").addEventListener("submit",async(e)=>{
    e.preventDefault();
    // console.log(e.currentTarget);
    let DataForm=new FormData(e.currentTarget)
    let DataTrans=Object.fromEntries(DataForm)
    console.log(DataForm);
    
    let id=butEnregesterModifi.dataset.id
    try {
        await stockApi.ModifierData(id,DataTrans)

        const data=await stockApi.loadData();
        affichage(data)
        
        modalAjouter.hide()
         butCree.classList.remove("hiden")
        butEnregesterModifi.classList.add("hiden")

    } catch (error) {
        console.error(error)
    }
    
})




    