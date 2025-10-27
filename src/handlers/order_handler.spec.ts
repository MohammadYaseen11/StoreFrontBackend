import supertest from "supertest";
import app from "../server";
import client from "../database";

const request = supertest(app);

describe("Order Handler", () => {
  let token: string;
  let orderId: number;

  beforeAll(async () => {
    const conn = await client.connect();
    await conn.query(
      "TRUNCATE order_products, orders, users RESTART IDENTITY CASCADE"
    );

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
    await conn.query(
      "TRUNCATE order_products, orders, users RESTART IDENTITY CASCADE"
    );
    conn.release();
  });

  it("should create an order with authentication", async () => {
    const response = await request
      .post("/orders")
      .set("Authorization", `Bearer ${token}`)
      .send({
        user_id: 1,
        status: "active",
      });
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("active");
    orderId = response.body.id;
  });

  it("should get all orders with authentication", async () => {
    const response = await request
      .get("/orders")
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body.length).toBeGreaterThan(0);
  });

  it("should get order by id with authentication", async () => {
    const response = await request
      .get(`/orders/${orderId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("active");
  });

  it("should update an order with authentication", async () => {
    const response = await request
      .put(`/orders/${orderId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        status: "complete",
      });
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("complete");
  });

  it("should delete an order with authentication", async () => {
    const response = await request
      .delete(`/orders/${orderId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(200);
  });

  it("should not get orders without authentication", async () => {
    const response = await request.get("/orders");
    expect(response.status).toBe(401);
  });
});
