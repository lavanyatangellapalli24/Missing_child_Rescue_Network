import express from "express";

import {
  getDashboardData,
} from "../controllers/dashboardcontroller.js";


const router = express.Router();


/*
=========================================================
USER DASHBOARD ROUTES
=========================================================
*/


/*
GET DASHBOARD DATA

GET /api/dashboard
*/

router.get(
  "/",
  getDashboardData
);


export default router;