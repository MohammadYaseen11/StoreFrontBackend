import supertest from "supertest";
import app from "../server";
import { UserModel } from "../models/user";
import client from "../database";

const request = supertest(app);
const userModel = new UserModel();

describe("User Handler", () => {
  let token: string;
  let userId: number;

  beforeAll(async () => {
    const conn = await client.connect();
    await conn.query("TRUNCATE users RESTART IDENTITY CASCADE");
    conn.release();
  });

  afterAll(async () => {
    const conn = await client.connect();
    await conn.query("TRUNCATE users RESTART IDENTITY CASCADE");
    conn.release();
  });

  it("should create a new user", async () => {
    const response = await request.post("/users").send({
      username: "testuser",
      first_name: "Test",
      last_name: "User",
      password_digest: "password123",
    });
    expect(response.status).toBe(200);
    expect(response.body.username).toBe("testuser");
    expect(response.body.token).toBeDefined();
    token = response.body.token;
    userId = response.body.id;
  });

  it("should authenticate a user", async () => {
    const response = await request.post("/users/authenticate").send({
      username: "testuser",
      password: "password123",
    });
    expect(response.status).toBe(200);
    expect(response.body.username).toBe("testuser");
    expect(response.body.token).toBeDefined();
  });

  it("should not authenticate with wrong password", async () => {
    const response = await request.post("/users/authenticate").send({
      username: "testuser",
      password: "wrongpassword",
    });
    expect(response.status).toBe(401);
  });

  it("should get all users with authentication", async () => {
    const response = await request
      .get("/users")
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body.length).toBeGreaterThan(0);
  });

  it("should get user by id with authentication", async () => {
    const response = await request
      .get(`/users/${userId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body.username).toBe("testuser");
  });

  it("should not get users without authentication", async () => {
    const response = await request.get("/users");
    expect(response.status).toBe(401);
  });
});
