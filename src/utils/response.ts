import type { Response } from "express";
import httpStatus from "http-status";

class ResponseHandler {
	respondSuccessWithPaginator(
		res: Response,
		data: any[] = [],
		paginator = {},
		message = "",
		{ statusCode = httpStatus.OK } = {},
	) {
		return res.status(statusCode).json({
			success: true,
			data,
			message,
			paginator,
		});
	}

	respondSuccess(
		res: Response,
		data: any,
		message = "",
		{ statusCode = httpStatus.OK } = {},
	) {
		return res.status(statusCode).json({
			success: true,
			data,
			message,
		});
	}

	respondCreated(res: Response, data: any, message = "") {
		return res.status(httpStatus.CREATED).json({
			success: true,
			data,
			message,
		});
	}

	responseError(
		res: Response,
		error: any = "",
		message = "Error",
		{ statusCode = httpStatus.BAD_REQUEST } = {},
	) {
		return res.status(statusCode).json({
			success: false,
			error,
			message,
		});
	}

	responseNotFound(
		res: Response,
		error: any = "",
		message = "Not Found",
		{ statusCode = httpStatus.NOT_FOUND } = {},
	) {
		return res.status(statusCode).json({
			success: false,
			error,
			message,
		});
	}
}

export const responseHandler = new ResponseHandler();
