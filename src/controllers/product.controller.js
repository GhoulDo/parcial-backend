import products from "../data/products.js";


export const getProducts = (req, res) => {
  res.json(products);
};


export const createProduct = (req, res) => {
  const { name, price } = req.body;

  // Validacion basica: ambos campos deben existir y price debe ser mayor a 0.
  if (!name || price === undefined || Number(price) <= 0) {
    return res.status(400).json({ message: "Datos inválidos" });
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price: Number(price)
  };

  products.push(newProduct);
  return res.status(201).json(newProduct);
};


export const searchProducts = (req, res) => {
  const { name } = req.query;

  // Si no llega query, no rompe y devuelve todos los productos.
  if (!name) {
    return res.json(products);
  }

  const searchTerm = String(name).toLowerCase();
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm)
  );

  return res.json(filteredProducts);
};