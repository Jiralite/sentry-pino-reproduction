import { init, pinoIntegration } from "@sentry/node";

// Populate this.
const SENTRY_DATA_SOURCE_NAME = "" as const;

init({
	dsn: SENTRY_DATA_SOURCE_NAME,
	enableLogs: true,
	integrations: [pinoIntegration()],
	beforeSendLog: (event) => {
		console.log(event); // This logs successfully.
		return event;
	},
	sendDefaultPii: true,
});
