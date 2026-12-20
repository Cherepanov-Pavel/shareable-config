#!/usr/bin/env node
/* eslint-disable no-await-in-loop */

import {
	spawnAsync,
} from "@/modules/shared/utils/node";
import {
	getPkgJson,
} from "@/modules/shared/utils/package-json";
import {
	arrayFilter,
} from "@/modules/shared/utils/typescript/array";
import {
	objectKeys,
} from "@/modules/shared/utils/typescript/object";

const pkgJson = getPkgJson();
const excludedCommands = [
	"setup",
	"update",
	"set-env",
	/* TODO:
	remove after 3.0.0
	*/
	"get-all",
] as const;
const commands = arrayFilter(
	objectKeys(
		pkgJson.bin,
	),
	excludedCommands,
);

for (const command of commands) {
	try {
		await spawnAsync("npx", [
			"-p",
			pkgJson.name,
			command,
		]);
	} catch {
		console.error(
			`\nAn unexpected error occurred while executing the command: ${command}\n`,
		);
		process.exit(
			1,
		);
	}
}
