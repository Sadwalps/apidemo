import React, { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import Carousel from 'react-bootstrap/Carousel';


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
      <div>
        <Carousel data-bs-theme="dark">
          <Carousel.Item >
            <div className='container-fluid'>
              <div className="row">
                <div className="col-md-6">
                  <img className='w-100 rounded' src="https://cdn.dummyjson.com/recipe-images/28.webp" alt="" />
                </div>
                <div className="col-md-6">
                  <div className="row ">
                    <div className="col-12 p-2">
                      <img className='w-100 rounded' src="https://th.bing.com/th/id/R.6c32011c2b24e69171f6d9586efebcbc?rik=3dck6UVFW75E1Q&riu=http%3a%2f%2fwww.desidakaar.com%2fwp-content%2fuploads%2f2017%2f02%2fPlain-Dosa-Recipe-Sada-Dosa-Recipe.jpg&ehk=sKFNT%2fSACikEgH8pIjDecsf8Gy1szxUbc%2fQiNEXaLdA%3d&risl=&pid=ImgRaw&r=0" alt="" />
                    </div>
                    <div className="col-12 p-2">
                      <img className='w-100 rounded' src="https://wallpaperaccess.com/full/4883007.jpg" alt="" />
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </Carousel.Item>
          <Carousel.Item>
            <div className='container-fluid'>
              <div className="row">
                <div className="col-md-6">
                  <img className='w-100 rounded' src="https://cdn.dummyjson.com/recipe-images/11.webp" alt="" />
                </div>
                <div className="col-md-6">
                  <div className="row ">
                    <div className="col-12 p-2">
                      <img className='w-100 rounded' src="https://c.ndtvimg.com/2022-12/oppqfuf8_chicken-tikka_625x300_23_December_22.jpg?im=FeatureCrop,algorithm=dnn,width=620,height=350" alt="" />
                    </div>
                    <div className="col-12 p-2">
                      <img className='w-100 rounded' src="https://cdn.shopify.com/s/files/1/0593/9068/9432/files/Peri-Peri-Banner-1920x720_9e9e705e-e9f6-4dcf-a342-360af8f83bcc.jpg?v=1632654155" alt="" />
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </Carousel.Item>
          <Carousel.Item>
            <div className='container-fluid'>
              <div className="row">
                <div className="col-md-6">
                  <img className='w-100 rounded' src="https://cdn.dummyjson.com/recipe-images/23.webp" alt="" />
                </div>
                <div className="col-md-6">
                  <div className="row ">
                    <div className="col-12 p-2">
                      <img className='w-100 rounded' src="https://media-cdn2.greatbritishchefs.com/media/ijzo1qbs/img28748.whqc_1426x713q80.jpg" alt="" />
                    </div>
                    <div className="col-12 p-2">
                      <img className='w-100 rounded' src="https://blog.wilton.com/wp-content/uploads/sites/2/2019/01/delicious-chocolate-cake-ideas-feature-1080x506.jpg" alt="" />
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </Carousel.Item>
        </Carousel>
      </div>



      {/* coupon */}
      <div className='container-fluid mt-lg-5 mt-4 mb-lg-5 mb-4'>
        <div className="row p-2">
          <div className="col-md-1"></div>
          <div className="col-md-10 ">
            <div className="row px-4 py-5" style={{ backgroundColor: "rgba(226, 221, 221, 1)" }}>
              <div className="col-md-8">
                <h1 style={{ color: "black", fontWeight: "bold" }}>10% OFF Discount Coupons</h1>
                <h5 style={{ color: "grey", fontWeight: "bold" }}>Subscribe us to get 10% OFF on all the purchases</h5>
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