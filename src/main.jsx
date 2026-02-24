import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from './Home.jsx';
import About from './About.jsx';
import Data from './Data.jsx';
import Product from './Data/Products/Product.jsx';
import Customer from './Data/Customers/Customer.jsx';
import Seller from './Data/Sellers/Seller.jsx';
import DataLayout from './DataLayout.jsx';
import ProductDetails from './ProductDetails.jsx';
import ProductSearch from './ProductSearch.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path='/images/#' element={<Image/>}/>
        <Route path="/data" element={<DataLayout/>}>
          <Route index element={<Data />} />
          <Route path="products" element={<Product />} />
          <Route path="products/search" element={<ProductSearch />} />
          <Route path='products/:id' element={<ProductDetails/>}/>
          <Route path="customers" element={<Customer />} />
          <Route path="sellers" element={<Seller />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)