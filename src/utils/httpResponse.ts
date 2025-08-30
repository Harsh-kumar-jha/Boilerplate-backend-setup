import type { Request, Response } from "express";
import type { THttpResponse } from "../types/types.js";
import config from "../configs/config.js";
import { EApplicationEnvironment } from "../constants/application.js";
import loggers from "./loggers.js";

export default (req: Request, res: Response, responseStatusCode: number, responseMessage: string, data: unknown = null): void => {
    const response: THttpResponse = {
        success: true,
        statusCode: responseStatusCode,
        request: {
            ip: req.ip ?? null,
            method: req.method,
            url: req.originalUrl
        },
        message: responseMessage,
        data: data
    };
    loggers.info(`CONTROLLER_RESPONSE`, {
        meta: response
    });
    if (config.ENV === EApplicationEnvironment.PRODUCTION) {
        delete response.request.ip;
    }
    res.status(responseStatusCode).json(response);
};
