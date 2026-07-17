const products = [
    {
        id: 1,
        name: "Product 1",
        price: 1000,
    },
    {
        id: 2,
        name: "Product 2",
        price: 2000,
    }
];

import { getProductsModel, getProductByIdModel, createProductModel, updateProductModel, deleteProductModel } from "../models/Product.js";

export const getProducts = async (req, res) => {
    const products = await getProductsModel();
    res.json(products);
}

export const getProductById = async (req, res) => {
    // res.send(`product/${req.params.id}`)

    const {id} = req.params;
    const product = await getProductByIdModel(id);

    if (!product) {
      return res.status(404).json({
        message: "Producto no encontrado",
      })
    };
    res.json(product);
}


export const createProduct = async (req, res) => {
  const {title, price, description, stock} = req.body;

  if (!title || !price || !description ||!stock) {
    return res.status(422).json({message: "Faltan datos obligatorios"})
  };

  const newProduct = await createProductModel ({
    title,
    price,
    description,
    stock,
  });

  res.status(201).json(newProduct);
}

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const {title, price, description, stock} = req.body;

  if (!title || !price || !description ||!stock) {
    return res.status(422).json({message: "Faltan datos obligatorios"})
  };

  const updateProduct = await updateProductModel(id, {
    title,
    price,
    description,
    stock,
  });

  if (!updateProduct) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  res.status(201).json(updateProduct);
};


export const deleteProduct = async (req, res) => {
  const { id } = req.params;

  const deletedProduct = await deleteProductModel(id);

  if (!deletedProduct) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  res.json({
    message: "Producto eliminado",
    product: deletedProduct,
  });
};