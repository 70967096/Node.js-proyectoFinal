import db from "../config/firebase.js";
import { collection, addDoc } from "firebase/firestore";

const productsCollection = collection(db, "products");

const products = [
  {
    title: "Laptop Gamer",
    price: 1299.99,
    stock: 10,
    description: "Laptop potente para gaming y trabajo pesado.",
  },
  {
    title: "Teclado Mecánico",
    price: 89.5,
    stock: 25,
    description: "Teclado mecánico con switches azules y iluminación RGB.",
  },
  {
    title: "Mouse Inalámbrico",
    price: 49.99,
    stock: 40,
    description: "Mouse ergonómico con conexión Bluetooth y batería de larga duración.",
  },
  {
    title: "Monitor 27''",
    price: 199.99,
    stock: 15,
    description: "Monitor Full HD con diseño delgado y excelente calidad visual.",
  },
  {
    title: "Auriculares Bluetooth",
    price: 79.99,
    stock: 18,
    description: "Auriculares inalámbricos con cancelación de ruido y sonido envolvente.",
  },
];

const createProducts = () =>{
    products.forEach(async (product) => {
    await addDoc(productsCollection, product);    
});
};

createProducts()