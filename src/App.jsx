import { useState } from "react";
import Banner from "./Components/Banner/Banner"
import Cart from "./Components/Cart/Cart";
import Footer from "./Components/Footer/Footer"
import Models from "./Components/Models/Models";
import Navbar from "./Components/NavBar/Navbar"

const modelsFunc = async ()=> {
  const res = await fetch("/public/models.json");
  return res.json()
}

const modelPromise = modelsFunc();

function App() {

  const [activeTab, setActiveTab] = useState("models")
  
  const [carts, setCarts] = useState([])
  // console.log(carts)

  return (
    <>
      <Navbar></Navbar>

      <Banner></Banner>

      {/* name of each tab group should be unique */}
      <div className="tabs tabs-box bg-transparent justify-center mb-20">
        <input 
        type="radio" 
        name="my_tabs_1" 
        className="tab w-40 rounded-full" 
        aria-label="Models"
        onClick={()=> setActiveTab("models")}  
        defaultChecked/>

        <input type="radio" 
        name="my_tabs_1" 
        className="tab w-40 rounded-full" 
        aria-label={`Cart (${carts.length})`}
        onClick={()=> setActiveTab("cart")} 
        />
      </div>

      {activeTab === "models" && <Models modelPromise={modelPromise} carts={carts} setCarts={setCarts}></Models>}

      {activeTab === "cart" && <Cart carts={carts} setCarts={setCarts}></Cart>}

      <Footer></Footer>
    </>
  )
}

export default App
