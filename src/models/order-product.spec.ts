import { OrderProductModel } from "./order-product";
import { OrderModel } from "./order";
import { ProductModel } from "./product";
import { UserModel } from "./user";
import client from "../database";

const model = new OrderProductModel();
const orderModel = new OrderModel();
const productModel = new ProductModel();
const userModel = new UserModel();

describe("OrderProduct Model", () => {
  beforeAll(async () => {
    const conn = await client.connect();
    await conn.query(
      "TRUNCATE order_products, orders, products, users RESTART IDENTITY CASCADE"
    );

    await userModel.create({
      username: "testuser",
      first_name: "Test",
      last_name: "User",
      password_digest: "password123",
    });

    await productModel.create({
      name: "Test Product",
      price: "29.99",
      category: "Electronics",
    });

    await orderModel.create({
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

  it("should create a new order product", async () => {
    const orderProduct = await model.create({
      order_id: 1,
      product_id: 1,
      quantity: 2,
    });
    expect(orderProduct.order_id).toBe(1);
    expect(orderProduct.product_id).toBe(1);
    expect(orderProduct.quantity).toBe(2);
  });

  it("should get all order products", async () => {
    const orderProducts = await model.index();
    expect(orderProducts.length).toBeGreaterThan(0);
  });

  it("should get order product by id", async () => {
    const orderProduct = await model.show(1);
    expect(orderProduct.order_id).toBe(1);
  });

  it("should update an order product", async () => {
    const orderProduct = await model.update(1, {
      order_id: 1,
      product_id: 1,
      quantity: 3,
    });
    expect(orderProduct.quantity).toBe(3);
  });

  it("should get order products by order", async () => {
    const orderProducts = await model.getOrderProductsByOrder(1);
    expect(orderProducts.length).toBeGreaterThan(0);
  });

  it("should delete an order product", async () => {
    const deletedOrderProduct = await model.delete(1);
    expect(deletedOrderProduct.order_id).toBe(1);
  });
});
