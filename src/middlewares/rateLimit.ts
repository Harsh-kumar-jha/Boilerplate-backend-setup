import type { NextFunction, Request, Response } from "express";
import config from "../configs/config.js";
import { EApplicationEnvironment } from "../constants/application.js";
import { rateLimiterMongo } from "../configs/rate-limiter.js";
import httpError from "../utils/httpError.js";
import responseMessage from "../constants/responseMessage.js";

export default (req: Request, _: Response, next: NextFunction) => {
    if (config.ENV === EApplicationEnvironment.DEVELOPMENT) return next();

    if (rateLimiterMongo) {
        rateLimiterMongo
            .consume(req.ip as string, 1)
            .then(() => {
                next();
            })
            .catch((_err) => {
                httpError(next, new Error(responseMessage.TOO_MANY_REQUEST), req, 429);
            });
    }
};
