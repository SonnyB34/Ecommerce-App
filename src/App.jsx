import { useState, useEffect } from 'react';
import './App.css';
import { Routes, Route } from 'react-router';
import {
  AppNavbar,
  LandingPage,
  NewReleases,
  NewReleaseDetails,
  ShoppingCart,
} from './components';
import { Container } from 'react-bootstrap';

function App() {
  const [newreleases, setNewReleases] = useState([]);
  const [shoppingCart, setShoppingCart] = useState([]);

  async function fetchNewReleases() {
    try {
      const res = await fetch(
        'https://dummyjson.com/products/category/smartphones',
      );
      const data = await res.json();
      setNewReleases(data.products);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchNewReleases();
  }, []);

  return (
    <>
      <AppNavbar shoppingCart={shoppingCart} />
      <Container className="mt-4">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/newreleases"
            element={
              <NewReleases
                newreleases={newreleases}
                shoppingCart={shoppingCart}
                setShoppingCart={setShoppingCart}
              />
            }
          />
          <Route
            path="/newrelease-details/:id"
            element={
              <NewReleaseDetails
                newreleases={newreleases}
                shoppingCart={shoppingCart}
                setShoppingCart={setShoppingCart}
              />
            }
          />
          <Route
            path="/shopping-cart"
            element={
              <ShoppingCart
                newreleases={newreleases}
                shoppingCart={shoppingCart} setShoppingCart={setShoppingCart}
              />
            }
          />
        </Routes>
      </Container>
    </>
  );
}

export default App;
