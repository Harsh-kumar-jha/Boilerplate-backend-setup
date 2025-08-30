import { createLogger, format, transports } from "winston";
import "winston-mongodb";
import type { ConsoleTransportInstance, FileTransportInstance } from "winston/lib/winston/transports/index.js";
import util from "util";
import config from "../configs/config.js";
import { EApplicationEnvironment } from "../constants/application.js";
import path from "path";
import { blue, green, magenta, red, yellow } from "colorette";
import * as sourceMapSupport from "source-map-support";
import type { MongoDBTransportInstance } from "winston-mongodb";
import { fileURLToPath } from "url";
import { dirname } from "path";
sourceMapSupport.install();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const colorizedLevel = (level: string) => {
    switch (level) {
        case "ERROR":
            return red(level);
        case "INFO":
            return blue(level);
        case "WARN":
            return yellow(level);
        default:
            return level;
    }
};
const consoleLogFormat = format.printf((info) => {
    const { level, message, timestamp, meta = {} } = info;
    const customLevel = colorizedLevel(level.toUpperCase());
    const customTimestamp = green(timestamp as string);
    const customMessage = message;
    const customMeta = util.inspect(meta, {
        showHidden: false,
        depth: null,
        colors: true
    });

    const customLog = `${customLevel} [${customTimestamp}] ${customMessage}\n${magenta("META")} ${customMeta}\n`;
    return customLog;
});

const ConsoleTransporter = (): Array<ConsoleTransportInstance> => {
    if (config.ENV === EApplicationEnvironment.DEVELOPMENT) {
        return [
            new transports.Console({
                level: "info",
                format: format.combine(format.timestamp(), consoleLogFormat)
            })
        ];
    }
    return [];
};

const fileLogFormat = format.printf((info) => {
    const { level, message, timestamp, meta = {} } = info;
    const logMeta: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(meta as Record<string, unknown>)) {
        if (value instanceof Error) {
            logMeta[key] = {
                name: value.name,
                message: value.message,
                trace: value.stack || ""
            };
        } else {
            logMeta[key] = value;
        }
    }
    const logData = {
        level: level.toUpperCase(),
        message,
        timestamp,
        meta: logMeta
    };

    return JSON.stringify(logData, null, 4);
});

const FileTransporter = (): Array<FileTransportInstance> => {
    return [
        new transports.File({
            filename: path.join(__dirname, "../", "../", "logs", `${config.ENV}.log`),
            level: "info",
            format: format.combine(format.timestamp(), fileLogFormat)
        })
    ];
};

const MongodbTransporter = (): Array<MongoDBTransportInstance> => {
    return [
        new transports.MongoDB({
            level: "info",
            db: config.DATABASE_URL as string,
            metaKey: "meta",
            expireAfterSeconds: 3600 * 24 * 30,
            options: {
                useUnifiedTopology: true
            },
            collection: "application-logs"
        })
    ];
};
export default createLogger({
    defaultMeta: {
        meta: {}
    },
    transports: [...FileTransporter(), ...MongodbTransporter(), ...ConsoleTransporter()]
});
