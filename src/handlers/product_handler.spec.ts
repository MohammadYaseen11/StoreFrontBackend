import supertest from "supertest";
import app from "../server";
import client from "../database";

const request = supertest(app);

describe("Product Handler", () => {
  let token: string;
  let productId: number;

  beforeAll(async () => {
    const conn = await client.connect();
    await conn.query("TRUNCATE products RESTART IDENTITY CASCADE");

    const userResponse = await request.post("/users").send({
      username: "testuser",
      first_name: "Test",
      last_name: "User",
      password_digest: "password123",
    });
    token = userResponse.body.token;
    conn.release();
  });

  afterAll(async () => {
    const conn = await client.connect();
    await conn.query("TRUNCATE products, users RESTART IDENTITY CASCADE");
    conn.release();
  });

  it("should create a product with authentication", async () => {
    const response = await request
      .post("/products")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Test Product",
        price: "29.99",
        category: "Electronics",
      });
    expect(response.status).toBe(200);
    expect(response.body.name).toBe("Test Product");
    productId = response.body.id;
  });

  it("should get all products without authentication", async () => {
    const response = await request.get("/products");
    expect(response.status).toBe(200);
    expect(response.body.length).toBeGreaterThan(0);
  });

  it("should get product by id without authentication", async () => {
    const response = await request.get(`/products/${productId}`);
    expect(response.status).toBe(200);
    expect(response.body.name).toBe("Test Product");
  });

  it("should update a product with authentication", async () => {
    const response = await request
      .put(`/products/${productId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Updated Product",
        price: "39.99",
        category: "Electronics",
      });
    expect(response.status).toBe(200);
    expect(response.body.name).toBe("Updated Product");
  });

  it("should delete a product with authentication", async () => {
    const response = await request
      .delete(`/products/${productId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(200);
  });
});
