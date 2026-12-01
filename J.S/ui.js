import * as stockApi  from './stockApi.js'



let affichagePlanete=document.querySelector(".affichage--planete")

function affichage(plants){
     document.querySelector(".affichage--planete").replaceChildren()

     plants.forEach(plant => {
      let containar = document.createElement("li")
            containar.classList.add('containarplant')

      let imageElements=document.createElement("img")
     imageElements.src=plant.image       

     let idElelment = document.createElement("p")
            idElelment.textContent = plant.id

     let NameElelment = document.createElement("h4")
            NameElelment.textContent = plant.name   
            
      let scientificNameElelment = document.createElement("p")
            scientificNameElelment.textContent = plant.description        
     
     let categoryElelment = document.createElement("p")
       categoryElelment.textContent =  plant.category  
       
    let expositionElelment = document.createElement("p")
       expositionElelment.textContent =  plant.exposition  

     let wateringElelment = document.createElement("p")
       wateringElelment.textContent =  plant.watering

     let quantityElelment = document.createElement("p")
        quantityElelment.textContent = "quantity -> " + plant.quantity  

          let priceElelment = document.createElement("p")
        priceElelment.textContent =plant.price  + "DH" 

        
    let SupprimerCard = document.createElement("button")
        SupprimerCard.textContent = "Supprimer"
        SupprimerCard.setAttribute("data-id", plant.id)
        SupprimerCard.classList.add("ButSupprimer", "btn", "btn-danger")

         let ModifierCard = document.createElement("button")
        ModifierCard.textContent = "Modifier"
        ModifierCard.setAttribute("data-id", plant.id)
        ModifierCard.classList.add("ButModifier", "btn", "btn-primary")
 
SupprimerCard.addEventListener("click",async(e)=>{
    let id=e.currentTarget.dataset.id
    try{
        await stockApi.SupprimerPlant(id)
        data =data.filter((plant)=>  plant.id !== id)
         affichage(data)
    }
    catch(error){
     console.error(error)
    }
      
})

        

    
    



containar.append(imageElements,idElelment,NameElelment,scientificNameElelment,categoryElelment,expositionElelment,wateringElelment,quantityElelment,priceElelment,ModifierCard,SupprimerCard)

affichagePlanete.append(containar)        
});
}
async function init() {
    try {
        const data = await stockApi.loadData()
        affichage(data)
    } catch (error) {
        console.error("erreur:", error)
    }
}
init()


function Modifier(){

}

