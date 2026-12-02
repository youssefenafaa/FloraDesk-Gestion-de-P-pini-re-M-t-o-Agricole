

const API_URL = "http://localhost:3000"


export async function loadData() {
    const { data } = await axios.get(`${API_URL}/plants`);
    // console.log(data)
    return data
}
// loadData()

export async function supprimerPlant(id) {
    const response = await axios.delete(`${API_URL}/plants/${id}` );
    return response.data;
}

export async function ajouterPlant(plant) {
    const {data} = await axios.post(` ${API_URL}/plants`, plant);

    return data;
}
export async function getCard(id) {
    return await axios.get(`${API_URL}/plants/`+id)
    
}

export async function modifierData(id,card) {
    const option ={
        method:'PUT',
        url:`${API_URL}/plants/`+id,
          data:card
    }
    const { data } = await axios.request(option)
        // console.log(data)
    return data;

  
}
export async function filtarData(name,category,resolved){
    const object={}
    if(name){

    object["name:contains"]=name
    }
    if(category){
     object.category=category
    }
    
    try{
        const response=await axios.get(`${API_URL}/plants`,{
            params:object
        })
    resolved(response.data)
    }
   catch(error){
    console.error(error)
   }
}


// export function filterData(name,category,sort,order){

// }