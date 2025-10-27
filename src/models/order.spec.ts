import { OrderModel } from "./order";
import { UserModel } from "./user";
import client from "../database";

const model = new OrderModel();
const userModel = new UserModel();

describe("Order Model", () => {
  beforeAll(async () => {
    const conn = await client.connect();
    await conn.query(
      "TRUNCATE order_products, orders, users RESTART IDENTITY CASCADE"
    );

    await userModel.create({
      username: "testuser",
      first_name: "Test",
      last_name: "User",
      password_digest: "password123",
    });
    conn.release();
  });

  afterAll(async () => {
    const conn = await client.connect();
    await conn.query(
      "TRUNCATE order_products, orders, users RESTART IDENTITY CASCADE"
    );
    conn.release();
  });

  it("should create a new order", async () => {
    const order = await model.create({
      user_id: 1,
      status: "active",
    });
    expect(order.user_id).toBe(1);
    expect(order.status).toBe("active");
  });

  it("should get all orders", async () => {
    const orders = await model.index();
    expect(orders.length).toBeGreaterThan(0);
  });

  it("should get order by id", async () => {
    const order = await model.show(1);
    expect(order.user_id).toBe(1);
  });

  it("should update an order", async () => {
    const order = await model.update(1, "complete");
    expect(order.status).toBe("complete");
  });

  it("should get orders by user", async () => {
    const orders = await model.getOrdersByUser(1);
    expect(orders.length).toBeGreaterThan(0);
  });

  it("should delete an order", async () => {
    const deletedOrder = await model.delete(1);
    expect(deletedOrder.user_id).toBe(1);
  });
});
