import { Router } from "express";
import { getAppointments, patchAppointment, postAppointment } from "../controllers/appointmentController.js";
import { getFacilities } from "../controllers/facilityController.js";
import { getHealth } from "../controllers/healthController.js";

export const apiRouter = Router();

apiRouter.get("/health", getHealth);
apiRouter.get("/facilities", getFacilities);
apiRouter.get("/appointments", getAppointments);
apiRouter.post("/appointments", postAppointment);
apiRouter.patch("/appointments/:id", patchAppointment);
