import {
	DeleteObjectCommand,
	GetObjectCommand,
	PutObjectCommand,
	S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export const s3 = new S3Client({
	credentials: {
		accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
		secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
	},
	region: process.env.AWS_DEFAULT_REGION || "us-east-1",
});

export const shortenUrl = async (longUrl: string): Promise<string> => {
	try {
		const response = await axios.get(
			`https://tinyurl.com/api-create.php?url=${encodeURIComponent(longUrl)}`,
		);
		return response.data;
	} catch (error: any) {
		console.error("Error shortening URL with TinyURL:", error.message);
		throw new Error("Could not shorten URL");
	}
};

export const s3GetAllImage = async (photoKey: string): Promise<string> => {
	if (!process.env.AWS_BUCKET_NAME) {
		throw new Error("Missing AWS bucket name in .env");
	}

	const getObjectParams = {
		Bucket: process.env.AWS_BUCKET_NAME,
		Key: photoKey,
	};
	const command = new GetObjectCommand(getObjectParams);
	const url = await getSignedUrl(s3, command, { expiresIn: 10000 });
	return url;
};

export const s3DelImage = async (photoKey: string): Promise<void> => {
	if (!process.env.AWS_BUCKET_NAME) {
		throw new Error("Missing AWS bucket name in .env");
	}

	const params = {
		Bucket: process.env.AWS_BUCKET_NAME,
		Key: photoKey,
	};
	try {
		await s3.send(new DeleteObjectCommand(params));
		console.log("Image deleted successfully");
	} catch (error) {
		console.error("Error deleting image from S3:", error);
		throw error;
	}
};

export const s3UploadImage = async (
	data: Buffer,
	mimetype: string,
	photoKey: string,
): Promise<void> => {
	if (!process.env.AWS_BUCKET_NAME) {
		throw new Error("Missing AWS bucket name in .env");
	}

	const param = {
		Bucket: process.env.AWS_BUCKET_NAME,
		Key: photoKey,
		Body: data,
		ContentType: mimetype,
	};
	const command = new PutObjectCommand(param);
	const res = await s3.send(command);

	console.log("s3 Uploaded");
};
