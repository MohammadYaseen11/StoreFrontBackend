import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/users";
import productRoutes from "./routes/products";
import orderRoutes from "./routes/orders";
import orderProductRoutes from "./routes/order-products";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/users", userRoutes);
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);
app.use("/order-products", orderProductRoutes);

app.get("/", (_req: Request, res: Response): void => {
  res.json("Storefront Backend API");
});

app.listen(port, (): void => {
  console.log(`Server is running on port ${port}`);
});

export default app;
