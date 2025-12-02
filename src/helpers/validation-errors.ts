import httpStatus from "http-status";

interface ValidationErrorOptions {
	errors?: any[] | null;
	errorCode?: string | number | null;
}

export default class ValidationError extends Error {
	public status: number;
	public errorCode: string;
	public errors: any[];
	public details: any[];

	constructor(
		details: any[] = [],
		{ errors = null, errorCode = null }: ValidationErrorOptions = {},
	) {
		const message = details[0]?.message || "Validation error";
		super(message);

		this.name = "ValidationError";
		this.message = message;
		this.status = httpStatus.UNPROCESSABLE_ENTITY;
		this.errorCode = String(errorCode || httpStatus.UNPROCESSABLE_ENTITY);
		this.errors = errors || [];
		this.details = details;

		// Maintains proper stack trace
		Error.captureStackTrace(this, this.constructor);
	}
}
