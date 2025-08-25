import React from 'react'
import Home from './pages/home'
import Cart from './pages/cart'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Forschung from './pages/forschung'
import Magazin from './pages/magazin'
import Product_list from './pages/product_list'
import Product from './pages/product'
import Unsere_mission from './pages/unsere_mission'
import Unsere_store from './pages/unsere_store'
import Qualitat from './pages/qualitat'
import Checkout from './pages/checkout'
import Naturlich_alles_drin from './pages/naturlich_alles_drin'
import Login from './components/Login'
import Register from './components/Register'
import Footer from './components/Footer'
import Header from './components/Header'

const App = () => {
  return (
    <div className='container'>
    <Header />
      <BrowserRouter>
      
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/forschung" element={<Forschung />} />
          <Route path="/magazin" element={<Magazin />} />
          <Route path="/product_list" element={<Product_list />} />
          <Route path="/product" element={<Product />} />
          <Route path="/unsere_mission" element={<Unsere_mission />} />
          <Route path="/unsere_store" element={<Unsere_store />} />
          <Route path="/qualitat" element={<Qualitat />} />
          <Route path="/naturlich_alles_drin" element={<Naturlich_alles_drin />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </div>
  )
}

export default App
