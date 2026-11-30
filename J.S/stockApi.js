

const API_URL = "http://localhost:3000"


export async function loadData(){
const {data} = await axios.get(`${API_URL}/plants`);
// console.log(data)
return data
}
// loadData()

