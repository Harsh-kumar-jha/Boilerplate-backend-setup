import app from "./app.js";
import config from "./configs/config.js";
import { initRateLimiter } from "./configs/rate-limiter.js";
import databaseService from "./services/databaseService.js";
import loggers from "./utils/loggers.js";

const server = app.listen(config.PORT);

(async () => {
    try {
        const connection = await databaseService.connect();
        loggers.info(`DATABASE_CONNECTION`, {
            meta: {
                CONNECTION_NAME: connection.name
            }
        });

        initRateLimiter(connection);
        loggers.info(`RATELIMIT_INITIATED:`, {});

        loggers.info(`Application_start:`, {
            meta: {
                PORT: config.PORT,
                SERVER_URL: config.SERVER_URL
            }
        });
    } catch (error) {
        loggers.info(`Application_stopped:`, {
            meta: error
        });
        server.close((err) => {
            loggers.error("Application_error", { meta: err });
        });
        process.exit(1);
    }
})();
