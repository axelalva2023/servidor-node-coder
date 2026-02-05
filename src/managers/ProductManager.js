import fs from "fs/promises";

class ProductManager {
  constructor(path) {
    this.path = path;
  }

  async existeArchivo() {
    try {
      await fs.readFile(this.path, "utf-8");
    } catch (error) {
      await fs.writeFile(this.path, JSON.stringify([]));
    }
  }

  async getProducts() {
    await this.existeArchivo();
    const data = await fs.readFile(this.path, "utf-8");
    return JSON.parse(data);
  }

  async addProduct(product) {
    const products = await this.getProducts();

    const newProduct = {
      id: products.length > 0
        ? products[products.length - 1].id + 1
        : 1,
      ...product
    };

    products.push(newProduct);
    await fs.writeFile(this.path, JSON.stringify(products, null, 2));
    return newProduct;
  }

  async updateProduct(id, data) {
  const products = await this.getProducts();

  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return null;
  }

  // NO permitir que se modifique el id
  const updatedProduct = {
    ...products[index],
    ...data,
    id: products[index].id
  };

  products[index] = updatedProduct;

  await fs.writeFile(this.path, JSON.stringify(products, null, 2));

  return updatedProduct;
}

async deleteProduct(id) {
  const products = await this.getProducts();

  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return false;
  }

  products.splice(index, 1);

  await fs.writeFile(this.path, JSON.stringify(products, null, 2));

  return true;
}

}

export default ProductManager;
