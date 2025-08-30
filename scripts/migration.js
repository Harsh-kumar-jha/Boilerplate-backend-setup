import { argv, exit } from "process";
const { exec } = require("child_process");

const command = argv[2];
const migrationName = argv[3];

const validCommands = ["create", "up", "down", "list", "prune"];
if (!validCommands.includes(command)) {
    console.error(`Invalid command:Command must be one of ${validCommands}`);
    exit(0);
}
const commandsWithoutMigrationNameRequired = ["list", "prune"];
if (!commandsWithoutMigrationNameRequired.includes(command)) {
    if (!migrationName) {
        console.error(`Migration name is required`);
        exit(0);
    }
}

function runNpmScript() {
    return new Promise((reject, resolve) => {
        let execCommand = ``;

        if (commandsWithoutMigrationNameRequired.includes(command)) {
            execCommand = `migrate ${command}`;
        } else {
            execCommand = `migrate ${command} ${migrationName}`;
        }

        const childProcess = exec(execCommand, (error, stdout) => {
            if (error) reject(`Error running script:${error}`);
            else resolve(stdout);
        });

        childProcess.stderr.on("data", (data) => {
            console.error(data);
        });
    });
}

runNpmScript()
    .then((output) => {
        console.log(output);
    })
    .catch((error) => {
        console.error("Error: ", error);
    });
