

const API_URL = "http://localhost:3000"


export async function loadData() {
    const { data } = await axios.get(`${API_URL}/plants`);
    // console.log(data)
    return data
}
// loadData()

export async function SupprimerPlant(id) {
    const response = await axios.delete(`${API_URL}/plants/${id}` );
    return response.data;
}

export async function AjouterPlant(plant) {
    const {data} = await axios.post(` ${API_URL}/plants`, plant);

    return data;
}
export async function GetCard(id) {
    return await axios.get(`${API_URL}/plants/`+id)
    
}

export async function ModifierData(id,card) {
    const option ={
        method:'PUT',
        url:`${API_URL}/plants/`+id,
          data:card
    }
    const { data } = await axios.request(option)
        // console.log(data)
    return data;

  
}

export let object={
      id: "",
      name: "",
      scientificName: "",
      category: "",
      exposition:"",
      watering: "",
      quantity: 0,
      price: 0,
      image: ""
    }

