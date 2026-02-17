import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'
const App = () => {

  const [userData, setUserData] = useState([])
  const [page, setPage] = useState(1)

  const getData= async ()=>{
    const response= await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=20`)
    setUserData(response.data)
  }

  useEffect(function(){
    getData()
  },[page])

  let printUserData="Loading..."

  if(userData.length>0){
    printUserData=userData.map(function(elem){
      return <div key={elem.id}>
        <Card elem={elem}/>   
      </div>
    })
  }

  return (
    <div className="bg-gray-900 min-h-lvh h-full p-5">
      <div className='text-center text-gray-400 font-bold m-5'>Gallery</div>
      <div className='flex flex-wrap gap-10'>
        {printUserData}
      </div>
      <div className='flex justify-center items-center p-5'>
        <button 
        style={{opacity: page==1?0.5:1}}
          onClick={()=>{
            if(page>1)
              setUserData([])
             setPage(page-1)
          }}
          className="bg-gray-500 cursor-pointer active:scale-95 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-2">
            Prev
        </button>
        <h4 className='text-white mx-2'>Page {page}</h4>
        <button 
          onClick={()=>{
            setUserData([])
            setPage(page+1)
          }}
          className="bg-gray-500 cursor-pointer active:scale-95 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Next
        </button>
      </div>
    </div>
  )
}

export default App