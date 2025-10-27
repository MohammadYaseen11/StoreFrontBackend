import { UserModel } from "./user";
import client from "../database";

const model = new UserModel();

describe("User Model", () => {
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
    const user = await model.create({
      username: "testuser",
      first_name: "Test",
      last_name: "User",
      password_digest: "password123",
    });
    expect(user.username).toBe("testuser");
    expect(user.first_name).toBe("Test");
    expect(user.last_name).toBe("User");
  });

  it("should get all users", async () => {
    const users = await model.index();
    expect(users.length).toBeGreaterThan(0);
  });

  it("should get user by id", async () => {
    const user = await model.show(1);
    expect(user.username).toBe("testuser");
  });

  it("should authenticate user with correct password", async () => {
    const user = await model.authenticate("testuser", "password123");
    expect(user).toBeTruthy();
  });

  it("should not authenticate user with incorrect password", async () => {
    const user = await model.authenticate("testuser", "wrongpassword");
    expect(user).toBeNull();
  });

  it("should delete a user", async () => {
    const deletedUser = await model.delete(1);
    expect(deletedUser.username).toBe("testuser");
  });
});
