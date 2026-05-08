import { useState } from "react"
import { useEffect } from "react"
import axios from 'axios'



function App() {
  const [apiData, setApiData] = useState([])
  useEffect(() => {
    axios.get('/api/dataLaao')
    .then((response)=>{setApiData(response.data)})
    .catch((error)=>{console.log(error)})
  },[])

  return (
    <div style={{display:"flex",flexWrap:"wrap"}}>
      {apiData.map((elem)=>(
        <div>
          <div>
          {elem.id}

          </div>
          <h1>
          {elem.setup }
          </h1>
          <p>{elem.punchline}</p>
        </div>

      ))}
    </div>
  )
}


export default App