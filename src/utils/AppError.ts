import httpStatus from "http-status";

interface ErrorOptions {
	errors?: string[] | null;
	errorCode?: string | number | null;
	stack?: string | null;
}

export class ExtendableError extends Error {
	status: number;
	errorCode: string | number;
	errors: string[];
	isPublic: boolean;
	isOperational: boolean;
	originalStacks?: string[];

	constructor(
		message: string,
		status: number,
		isPublic: boolean,
		{ errors = null, errorCode = null, stack = null }: ErrorOptions = {},
	) {
		super(message);
		Object.setPrototypeOf(this, new.target.prototype); // restore prototype chain

		this.name = this.constructor.name;
		this.status = status;
		this.errorCode = errorCode || status;
		this.errors = errors || [];
		this.isPublic = isPublic;
		this.isOperational = true;

		if (stack) {
			this.originalStacks = stack.split("\n");
		}

		Error.captureStackTrace(this, this.constructor);
	}
}

export default class APIError extends ExtendableError {
	constructor(
		message: string,
		status: number = httpStatus.INTERNAL_SERVER_ERROR,
		isPublic = false,
		options: ErrorOptions = {},
	) {
		super(message, status, isPublic, options);
	}
}
