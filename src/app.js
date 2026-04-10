import express from "express";
import inspectionRoutes from "./modules/inspection/routes/inspection.routes.js";

const app = express();

app.use(express.json());

app.use("/api/v1/inspection", inspectionRoutes)

export default app;