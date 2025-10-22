import axios from 'axios';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router'
import { Header } from '../../components/Header';
import { ProductsGrid } from './ProductsGrid';
import './HomePage.css'

export function HomePage({ cart, loadCart }) {

  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');

  const [products, setProducts] = useState([]);
  

  // in useEffect, we can control when some code runs
  useEffect(() => {
    
    const fetchHomeData = async () => {
      let response = await axios.get('/api/products')

      if (search){
        response = await axios.get(`/api/products?search=${search}`);
      }

      setProducts(response.data);
    }

    fetchHomeData();

      //Dependency Array, let us control when useEffect runs
      // [] = only run once
  }, [search]);
  

  return (
    <>
      <link rel="icon" type="image/svg+xml" 
      href='../../../public/images/home-favicon.png' />
      <title>Ecommerce Project</title>

      <Header cart={cart}/>

      <div className="home-page">
        <ProductsGrid products={products} loadCart={loadCart}/>
      </div>
    </>
  );
}