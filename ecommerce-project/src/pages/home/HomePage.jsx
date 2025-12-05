import "./HomePage.css";
import axios from "axios";
import { Headers } from "../../components/Headers";
import { ProductGrid } from "./ProductGrid";
// import { products } from "../data/products";
import { useEffect, useState } from "react";

export function HomePage({ cart, loadCart }) {
  const [products, setProducts] = useState([]);

  // useEffect(() => {
  //   // fetch is a built in function to call data
  //   // fetch("http://localhost:3000/api/products")
  //   //   .then((response) => {
  //   //     return response.json();
  //   //   })
  //   //   .then((data) => {
  //   //     console.log(data);
  //   //   });
  // using Promise
  //   axios.get("/api/products").then((response) => {
  //     setProducts(response.data);
  //   });
  //   // taking the cart items data
  // }, []); //using dependency array we can control how many times the useEffect run
  useEffect(() => {
    // fetch is a built in function to call data
    // fetch("http://localhost:3000/api/products")
    //   .then((response) => {
    //     return response.json();
    //   })
    //   .then((data) => {
    //     console.log(data);
    //   });
    // using async await
    // when using async await inside useEffect we need to create a new function and run it
    const getHomeData = async () => {
      const response = await axios.get("/api/products");
      setProducts(response.data);
    };
    getHomeData();
    // taking the cart items data
  }, []); //using dependency array we can control how many times the useEffect run
  return (
    <>
      <title>Ecommerce Project</title>
      <Headers cart={cart} />

      <div className="home-page">
        <ProductGrid products={products} loadCart={loadCart} />
      </div>
    </>
  );
}
