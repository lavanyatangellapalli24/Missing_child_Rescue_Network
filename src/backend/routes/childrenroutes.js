import express from "express";

import {
  getChildren,
  getChildById,
} from "../controllers/childrencontroller.js";


const router =
  express.Router();


/*
=========================================================
GET ALL CHILDREN

GET /api/children
=========================================================
*/

router.get(
  "/",
  getChildren
);


/*
=========================================================
GET SINGLE CHILD

GET /api/children/:caseId
=========================================================
*/

router.get(
  "/:caseId",
  getChildById
);


export default router;