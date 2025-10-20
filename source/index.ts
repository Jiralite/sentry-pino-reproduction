import pino from "pino";

const logger = pino();

logger.info(new Error("This is an error."), "Error from reprodution.");

logger.info(
  new AggregateError(
    [new Error("Error 1"), new Error("Error 2")],
    "Aggregation!",
  ),
  "Aggregate error from reprodution.",
);
