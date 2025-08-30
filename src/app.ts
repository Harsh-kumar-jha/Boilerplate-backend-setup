import express, { type Application, type NextFunction, type Request, type Response } from "express";
import path from "path";
import rootRouter from "./routers/rootRouter.js";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";
import responseMessage from "./constants/responseMessage.js";
import httpError from "./utils/httpError.js";
import helmet from "helmet";
import cors from "cors";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app: Application = express();

// middlewares
app.use(helmet());
app.use(
    cors({
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"],
        origin: [],
        credentials: true
    })
);
app.use(express.json());
app.use(express.static(path.join(__dirname, "../", "public")));

// routes
app.use("/api/v1", rootRouter);

// 404 handler
app.use((req: Request, _: Response, next: NextFunction) => {
    try {
        throw new Error(responseMessage.NOT_FOUND("route"));
    } catch (error) {
        httpError(next, error, req, 404);
    }
});
// global error handler
app.use(globalErrorHandler);

export default app;
