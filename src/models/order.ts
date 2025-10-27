import client from "../database";

export interface Order {
  id?: number;
  user_id: number;
  status: string;
  created_at?: Date;
  updated_at?: Date;
}

export class OrderModel {
  async index(): Promise<Order[]> {
    try {
      const conn = await client.connect();
      const sql = "SELECT * FROM orders";
      const result = await conn.query(sql);
      conn.release();
      return result.rows;
    } catch (err) {
      throw new Error(`Could not get orders. Error: ${err}`);
    }
  }

  async show(id: number): Promise<Order> {
    try {
      const conn = await client.connect();
      const sql = "SELECT * FROM orders WHERE id=($1)";
      const result = await conn.query(sql, [id]);
      conn.release();
      return result.rows[0];
    } catch (err) {
      throw new Error(`Could not find order ${id}. Error: ${err}`);
    }
  }

  async create(o: Order): Promise<Order> {
    try {
      const conn = await client.connect();
      const sql =
        "INSERT INTO orders (user_id, status) VALUES($1, $2) RETURNING *";
      const result = await conn.query(sql, [o.user_id, o.status]);
      conn.release();
      return result.rows[0];
    } catch (err) {
      throw new Error(`Could not add new order. Error: ${err}`);
    }
  }

  async update(id: number, status: string): Promise<Order> {
    try {
      const conn = await client.connect();
      const sql =
        "UPDATE orders SET status=($1), updated_at=CURRENT_TIMESTAMP WHERE id=($2) RETURNING *";
      const result = await conn.query(sql, [status, id]);
      conn.release();
      return result.rows[0];
    } catch (err) {
      throw new Error(`Could not update order ${id}. Error: ${err}`);
    }
  }

  async delete(id: number): Promise<Order> {
    try {
      const conn = await client.connect();
      const sql = "DELETE FROM orders WHERE id=($1) RETURNING *";
      const result = await conn.query(sql, [id]);
      conn.release();
      return result.rows[0];
    } catch (err) {
      throw new Error(`Could not delete order ${id}. Error: ${err}`);
    }
  }

  async getOrdersByUser(user_id: number): Promise<Order[]> {
    try {
      const conn = await client.connect();
      const sql =
        "SELECT * FROM orders WHERE user_id=($1) ORDER BY created_at DESC";
      const result = await conn.query(sql, [user_id]);
      conn.release();
      return result.rows;
    } catch (err) {
      throw new Error(
        `Could not get orders for user ${user_id}. Error: ${err}`
      );
    }
  }
}
