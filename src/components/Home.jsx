import React, { useContext, useEffect } from "react";
import axios from "axios";
import { MyStore } from "../context/MyContext";
import ProductCard from "./ProductCard";

const Home = () => {

    let {productsData, setProductsData}=useContext(MyStore);

  let getProductData = async () => {
    try {
      let res = await axios.get("https://fakestoreapi.com/products");
      setProductsData(res.data);
    } catch (error) {
      console.log("Errors->", error);
    }
  };

  useEffect(()=>{
    getProductData()
  },[])
  
  return (
    <div className="grid grid-cols-5 gap-4">
      {
        productsData.map((val)=>{
            return <ProductCard key={val.id} products={val}/>
        })
      }
    </div>
  );
};

export default Home;
