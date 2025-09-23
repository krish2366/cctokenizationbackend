import express from "express";
import {
  createProject,
  updateProject,
  deleteProject,
  getProjects,
  getProjectById,
  getMyProjects,
  verifyProject,
  getMarketplaceProjects,
  updateProjectCredits,
  getProjectsToVerify,
} from "../controllers/projectController.js";

import { isUser } from "../middlewares/authMiddleware.js"; // authentication
import { adminOrAuditor } from "../middlewares/roleMiddleware.js"; // role-based auth (auditor/admin)

const router = express.Router();

router.post("/", isUser, createProject);

router.put("/:id", isUser, updateProject);

router.delete("/:id", isUser, deleteProject);

router.get("/", getProjects);

router.get("/getIndividualProject/:id", getProjectById);

router.get("/my/projects", isUser, getMyProjects);

router.patch("/:id/verify", isUser, adminOrAuditor, verifyProject);

router.get("/marketplace", getMarketplaceProjects);

router.patch("/:id/credits", isUser, updateProjectCredits);

router.get("/projectsToVerify",getProjectsToVerify)

export default router;
