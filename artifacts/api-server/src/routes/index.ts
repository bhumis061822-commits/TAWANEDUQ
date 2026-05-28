import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import studentsRouter from "./students";
import testsRouter from "./tests";
import schoolsRouter from "./schools";
import reviewsRouter from "./reviews";
import paymentsRouter from "./payments";
import historyRouter from "./history";
import dashboardRouter from "./dashboard";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(studentsRouter);
router.use(testsRouter);
router.use(schoolsRouter);
router.use(reviewsRouter);
router.use(paymentsRouter);
router.use(historyRouter);
router.use(dashboardRouter);

export default router;
