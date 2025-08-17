import React, { useState } from 'react'
import Navbar from './Component/Navbar/Navbar'
import { Route, Routes, useSearchParams } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Cart from './Pages/Cart/Cart'
import PlaceOrder from './Pages/PlaceOrder/PlaceOrder'
import Footer from './Component/Footer/Footer'
import LoginPopup from './Component/LoginPoupup/LoginPopup'
import MyOrder from './Pages/MyOrders/MyOrder'
import Verify from './Pages/Verify/Verify'

function App() {
  const [showLogin,setShowLogin]=useState(false)
  return (
    <>
    {showLogin?<LoginPopup setShowLogin={setShowLogin}/>:<></>}
    <div className='app'>
      <Navbar setShowLogin={setShowLogin}/>  
      <Routes>
        <Route path='/'element={<Home/>}/>
        <Route path="/cart"element={<Cart/>}/>
        <Route path='/order'element={<PlaceOrder/>}/>
        <Route path='/verify'element={<Verify/>}/>
        <Route path='/myorders'element={<MyOrder/>}/>
        
        </Routes>    
    </div>
    <Footer/>
    </>
  )
}

export default App
