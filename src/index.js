import createError from "http-errors";
import cors from "cors";
import logger from "morgan";
import cookieParser from "cookie-parser";
import path from "path";
import http from "http";
import express from "express";
import { fileURLToPath } from "url";
import { dirname } from "path";

import indexRouter from "./routes/index.route.js";
import usersRouter from "./routes/user.route.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const server = http.createServer(app);

// Middleware setup
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.use(cors());

// Routes
app.use("/", indexRouter);
app.use("/users", usersRouter);

// Catch 404
app.use((req, res, next) => {
    next(createError(404));
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.message);
    res.status(err.status || 500).json({ error: err.message });
});

server.listen(4000, () => {
    console.log(`Servidor corriendo en: http://localhost:4000`);
})

export default app;