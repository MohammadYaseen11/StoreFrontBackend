import client from "../database";

export interface OrderProduct {
  id?: number;
  order_id: number;
  product_id: number;
  quantity: number;
}

export class OrderProductModel {
  async index(): Promise<OrderProduct[]> {
    try {
      const conn = await client.connect();
      const sql = "SELECT * FROM order_products";
      const result = await conn.query(sql);
      conn.release();
      return result.rows;
    } catch (err) {
      throw new Error(`Could not get order products. Error: ${err}`);
    }
  }

  async show(id: number): Promise<OrderProduct> {
    try {
      const conn = await client.connect();
      const sql = "SELECT * FROM order_products WHERE id=($1)";
      const result = await conn.query(sql, [id]);
      conn.release();
      return result.rows[0];
    } catch (err) {
      throw new Error(`Could not find order product ${id}. Error: ${err}`);
    }
  }

  async create(op: OrderProduct): Promise<OrderProduct> {
    try {
      const conn = await client.connect();
      const sql =
        "INSERT INTO order_products (order_id, product_id, quantity) VALUES($1, $2, $3) RETURNING *";
      const result = await conn.query(sql, [
        op.order_id,
        op.product_id,
        op.quantity,
      ]);
      conn.release();
      return result.rows[0];
    } catch (err) {
      throw new Error(`Could not add new order product. Error: ${err}`);
    }
  }

  async update(id: number, op: OrderProduct): Promise<OrderProduct> {
    try {
      const conn = await client.connect();
      const sql =
        "UPDATE order_products SET order_id=($1), product_id=($2), quantity=($3) WHERE id=($4) RETURNING *";
      const result = await conn.query(sql, [
        op.order_id,
        op.product_id,
        op.quantity,
        id,
      ]);
      conn.release();
      return result.rows[0];
    } catch (err) {
      throw new Error(`Could not update order product ${id}. Error: ${err}`);
    }
  }

  async delete(id: number): Promise<OrderProduct> {
    try {
      const conn = await client.connect();
      const sql = "DELETE FROM order_products WHERE id=($1) RETURNING *";
      const result = await conn.query(sql, [id]);
      conn.release();
      return result.rows[0];
    } catch (err) {
      throw new Error(`Could not delete order product ${id}. Error: ${err}`);
    }
  }

  async getOrderProductsByOrder(order_id: number): Promise<OrderProduct[]> {
    try {
      const conn = await client.connect();
      const sql = "SELECT * FROM order_products WHERE order_id=($1)";
      const result = await conn.query(sql, [order_id]);
      conn.release();
      return result.rows;
    } catch (err) {
      throw new Error(
        `Could not get order products for order ${order_id}. Error: ${err}`
      );
    }
  }
}
