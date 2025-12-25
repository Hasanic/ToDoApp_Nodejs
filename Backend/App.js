import express from "express";
import bodyParser from "body-parser";
import tasksRoute from "./routes/tasksRoute.js";
import cors from "cors";

const app = express();

app.use(cors({
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

const configaration = (app) => {
  tasksRoute(app);
};

configaration(app);

export default app;

