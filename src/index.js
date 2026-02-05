import express from "express"
import ProductManager from "./managers/ProductManager.js";
import CartManager from "./managers/CartManager.js";

const app = express()

const manager = new ProductManager("./products.json");

const cartManager = new CartManager("./carts.json");

app.use(express.json())

app.listen(8080, () => console.log("hola mundo desde expres"))

app.get("/api/products", async (req, res) => {
  const products = await manager.getProducts();
  res.json(products);
});

app.get("/api/products/:pid", async (req, res) => {
  const { pid } = req.params;

  try {
    const products = await manager.getProducts();

    const product = products.find(p => p.id === Number(pid));

    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(product);

  } catch (error) {
    res.status(500).json({ error: "Error al obtener el producto" });
  }
});


app.get("/api/cart", (req, res) =>{
    res.send("Hola carrito")
})

app.post("/api/products", async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const product = await manager.addProduct(req.body);
    res.status(201).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/products/:pid", async (req, res) => {
  const { pid } = req.params;
  const data = req.body;

  try {
    const updatedProduct = await manager.updateProduct(Number(pid), data);

    if (!updatedProduct) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/products/:pid", async (req, res) => {
  const { pid } = req.params;

  try {
    const deleted = await manager.deleteProduct(Number(pid));

    if (!deleted) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/carts", async (req, res) => {
  try {
    const cart = await cartManager.createCart();
    res.status(201).json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/carts/:cid", async (req, res) => {
  const { cid } = req.params;

  try {
    const cart = await cartManager.getCartById(Number(cid));

    if (!cart) {
      return res.status(404).json({ error: "Carrito no encontrado" });
    }

    res.json(cart.products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/carts/:cid/product/:pid", async (req, res) => {
  const { cid, pid } = req.params;

  try {
    const cart = await cartManager.addProductToCart(
      Number(cid),
      Number(pid)
    );

    if (!cart) {
      return res.status(404).json({ error: "Carrito no encontrado" });
    }

    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



