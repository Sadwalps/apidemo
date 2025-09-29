import React, { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
function Home() {

  const [details,setDetails] = useState([])

  console.log(details);
  
  useEffect(()=>{
    axios.get("https://dummyjson.com/recipes").then((res)=>
      setDetails(res.data.recipes)
    ).catch((err)=>
      console.error(err)
      
    )
  },[])
  return (
   <>
   <div className='container-fluid '>
    <h1 className='text-dark mt-3 mb-2' style={{fontWeight:"bold"}}>Featured Recipes</h1>
    <div className="row">
     {details?.map((item)=>(<div className="col-lg-3 col-md-4 col-sm-6 col-12 p-2 mt-2">
        <img className='w-100' src={item?.image} alt="" />
        <div className='d-flex justify-content-between mt-2'>
          <h5 className=''>{item?.name}</h5>
          <h5 style={{fontWeight:"bold"}}>Rating:{item?.rating}</h5>
        </div>
      </div>))}
      
    </div>

   </div>
   </>
  )
}

export default Home