import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import db from "./config/db.js";

import childrenRoutes from "./routes/childrenroutes.js";
import dashboardRoutes from "./routes/dashboardroutes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;


/*
=========================================================
MIDDLEWARE
=========================================================
*/

app.use(cors());

app.use(express.json());


/*
=========================================================
HOME
=========================================================
*/

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "MCRN Backend is running",
  });
});


/*
=========================================================
DATABASE TEST
=========================================================
*/

app.get("/api/test-db", async (req, res) => {
  try {
    const [result] = await db.query(
      "SELECT 1 AS connected"
    );

    res.json({
      success: true,
      message: "MySQL connected successfully",
      data: result,
    });

  } catch (error) {

    console.error("Database error:", error);

    res.status(500).json({
      success: false,
      message: "MySQL connection failed",
      error: error.message,
    });

  }
});


/*
=========================================================
CHILDREN API
=========================================================
*/

app.use(
  "/api/children",
  childrenRoutes
);


/*
=========================================================
USER DASHBOARD API
=========================================================
*/

app.use(
  "/api/dashboard",
  dashboardRoutes
);


/*
=========================================================
START SERVER
=========================================================
*/

app.listen(PORT, () => {

  console.log(
    `MCRN Backend running on http://localhost:${PORT}`
  );

});