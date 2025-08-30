import type { NextFunction, Request } from "express";
import errorObjects from "./errorObjects.js";

export default (next: NextFunction, err: Error | unknown, req: Request, errorStatusCode: number = 500): void => {
    const errorObj = errorObjects(err, req, errorStatusCode);
    return next(errorObj);
};
