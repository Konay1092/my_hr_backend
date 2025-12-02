require("dotenv").config();
import express, {
	type Request,
	type Response,
	type NextFunction,
} from "express";

import cors from "cors";
import morgan from "morgan";
import { Prisma } from "@prisma/client";
import httpStatus from "http-status";
import ValidationError from "./helpers/validation-errors";
import APIError from "./utils/AppError";
const bodyParser = require("body-parser");
const fileupload = require("express-fileupload");
import router from "./modules/index";

const app = express();
const corsOptions = {
	origin: [
		"http://localhost:3000",
		"https://tms-housing.origin.com.mm",
		"https://tmshousing-demo.origin.com.mm",
	],
	methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
	allowedHeaders: ["Content-Type", "Authorization"],
	credentials: true,
};

app.use(morgan(":date[clf] :method :url :status :response-time ms"));
app.use(cors(corsOptions));
app.use(fileupload());
app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use((req: Request, res: Response, next: NextFunction) => {
	const headerSize = JSON.stringify(req.headers).length;
	console.log(`Header Size: ${headerSize} bytes`);
	next();
});
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
	if (err instanceof ValidationError) {
		const errors: string[] = [];
		for (const params of err.details || []) {
			errors.push(params.message);
		}
		const error = new APIError(
			errors[0],
			httpStatus.UNPROCESSABLE_ENTITY,
			true,
			{ errors },
		);
		return next(error);
	}

	if (!(err instanceof APIError)) {
		const apiError = new APIError(
			err.message,
			err.status || 500,
			err.isPublic,
			{
				stack: err.stack,
			},
		);
		return next(apiError);
	}

	return next(err);
});
app.use(router);




export default app;
