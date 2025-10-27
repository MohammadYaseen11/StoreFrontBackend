import supertest from "supertest";
import app from "../server";
import client from "../database";

const request = supertest(app);

describe("OrderProduct Handler", () => {
  let token: string;
  let orderProductId: number;

  beforeAll(async () => {
    const conn = await client.connect();
    await conn.query(
      "TRUNCATE order_products, orders, products, users RESTART IDENTITY CASCADE"
    );

    const userResponse = await request.post("/users").send({
      username: "testuser",
      first_name: "Test",
      last_name: "User",
      password_digest: "password123",
    });
    token = userResponse.body.token;

    await request
      .post("/products")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Test Product",
        price: "29.99",
        category: "Electronics",
      });

    await request.post("/orders").set("Authorization", `Bearer ${token}`).send({
      user_id: 1,
      status: "active",
    });

    conn.release();
  });

  afterAll(async () => {
    const conn = await client.connect();
    await conn.query(
      "TRUNCATE order_products, orders, products, users RESTART IDENTITY CASCADE"
    );
    conn.release();
  });

  it("should create an order product with authentication", async () => {
    const response = await request
      .post("/order-products")
      .set("Authorization", `Bearer ${token}`)
      .send({
        order_id: 1,
        product_id: 1,
        quantity: 2,
      });
    expect(response.status).toBe(200);
    expect(response.body.quantity).toBe(2);
    orderProductId = response.body.id;
  });

  it("should get all order products with authentication", async () => {
    const response = await request
      .get("/order-products")
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body.length).toBeGreaterThan(0);
  });

  it("should get order product by id with authentication", async () => {
    const response = await request
      .get(`/order-products/${orderProductId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body.quantity).toBe(2);
  });

  it("should update an order product with authentication", async () => {
    const response = await request
      .put(`/order-products/${orderProductId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        order_id: 1,
        product_id: 1,
        quantity: 3,
      });
    expect(response.status).toBe(200);
    expect(response.body.quantity).toBe(3);
  });

  it("should delete an order product with authentication", async () => {
    const response = await request
      .delete(`/order-products/${orderProductId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(200);
  });

  it("should not get order products without authentication", async () => {
    const response = await request.get("/order-products");
    expect(response.status).toBe(401);
  });
});
