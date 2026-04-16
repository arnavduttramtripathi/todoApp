const express = require("express");
const cors = require("cors");

const logger = require("./middlewares/loggerMiddleware");
const errorHandler = require("./middlewares/errorMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

// custom middleware
app.use(logger);

// routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/todos", require("./routes/todoRoutes"));

// error middleware (must be last)
app.use(errorHandler);

module.exports = app;
