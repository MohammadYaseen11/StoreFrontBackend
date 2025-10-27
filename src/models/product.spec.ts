import { ProductModel } from "./product";
import client from "../database";

const model = new ProductModel();

describe("Product Model", () => {
  beforeAll(async () => {
    const conn = await client.connect();
    await conn.query("TRUNCATE products RESTART IDENTITY CASCADE");
    conn.release();
  });

  afterAll(async () => {
    const conn = await client.connect();
    await conn.query("TRUNCATE products RESTART IDENTITY CASCADE");
    conn.release();
  });

  it("should create a new product", async () => {
    const product = await model.create({
      name: "Test Product",
      price: "29.99",
      category: "Electronics",
    });
    expect(product.name).toBe("Test Product");
    expect(product.price).toBe("29.99");
    expect(product.category).toBe("Electronics");
  });

  it("should get all products", async () => {
    const products = await model.index();
    expect(products.length).toBeGreaterThan(0);
  });

  it("should get product by id", async () => {
    const product = await model.show(1);
    expect(product.name).toBe("Test Product");
  });

  it("should update a product", async () => {
    const product = await model.update(1, {
      name: "Updated Product",
      price: "39.99",
      category: "Electronics",
    });
    expect(product.name).toBe("Updated Product");
  });

  it("should delete a product", async () => {
    const deletedProduct = await model.delete(1);
    expect(deletedProduct.name).toBe("Updated Product");
  });
});
