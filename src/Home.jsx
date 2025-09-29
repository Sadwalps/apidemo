import React, { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
function Home() {

  const [details, setDetails] = useState([])

  console.log(details);

  useEffect(() => {
    axios.get("https://dummyjson.com/recipes").then((res) =>
      setDetails(res.data.recipes)
    ).catch((err) =>
      console.error(err)

    )
  }, [])
  return (
    <>
    {/* Home */}
      <div className='container-fluid'>
        <div className="row">
          <div className="col-md-6">
            <img className='w-100 rounded' src="https://cdn.dummyjson.com/recipe-images/28.webp" alt="" />
          </div>
          <div className="col-md-6">
            <div className="row ">
              <div className="col-12 p-2">
                <img className='w-100 rounded' src="https://i.pinimg.com/originals/2c/ed/95/2ced95897329f914835cc3bc95c26cc9.jpg" alt="" />
              </div>
              <div className="col-12 p-2">
                <img className='w-100 rounded' src="https://wallpaperaccess.com/full/767316.jpg" alt="" />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* coupon */}
      <div className='container-fluid mt-lg-5 mt-4 mb-lg-5 mb-4'>
        <div className="row p-2">
          <div className="col-md-1"></div>
          <div className="col-md-10 ">
            <div className="row px-4 py-5" style={{backgroundColor:"rgba(226, 221, 221, 1)"}}>
              <div className="col-md-8">
                <h1 style={{color:"black",fontWeight:"bold"}}>10% OFF Discount Coupons</h1>
                <h5 style={{color:"grey",fontWeight:"bold"}}>Subscribe us to get 10% OFF on all the purchases</h5>
              </div>
              <div className="col-md-4 d-flex align-items-center">
                <button className='btn  px-5 py-3' id='emailmebtn'>
                  EMAIL ME
                </button>
              </div>

            </div>
          </div>
          <div className="col-md-1"></div>
        </div>

      </div>


      {/* All Recipes */}
      <div className='container-fluid mt-2 mb-4'>
        <h1 className='text-dark mt-3 mb-2' style={{ fontWeight: "bold" }}>All Recipes</h1>
        <div className="row">
          {details?.map((item) => (<div className="col-lg-3 col-md-4 col-sm-6 col-12 p-2 mt-2">
            <img className='w-100' src={item?.image} alt="" />
            <div className='d-flex justify-content-between mt-2'>
              <h5 className=''>{item?.name}</h5>
              <h5 style={{ fontWeight: "bold" }}>Rating:{item?.rating}</h5>
            </div>
          </div>))}

        </div>

      </div>
    </>
  )
}

export default Home