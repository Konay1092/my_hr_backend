import { v4 as uuid } from "uuid";
import { hashPassword } from "../helpers/auth";
import { findById } from "../modules/customer/services/customer.service";
import { s3UploadImage } from "./S3";

export const contractRequestFormatter = async (req: any) => {
	const {
		body: { contract_customer_property, billing_person, ...rest },
		files,
	} = req;

	// Convert stringified JSON fields to objects
	const parsedBillingPerson = billing_person ? JSON.parse(billing_person) : {};
	const parsedContractProperties = contract_customer_property
		? JSON.parse(contract_customer_property)
		: [];

	const uploadedFiles = await handleFileUploads(files);

	let customerData: any;

	if (!Number(rest.customer_id)) {
		// Create new customer
		const password = await hashPassword(rest.password);
		customerData = {
			customer_category_id: Number(rest.customer_category_id),
			profile: uploadedFiles.profile,
			customer_name: rest.customer_name,
			password,
			nrc: rest.nrc,
			email: rest.email,
			phone_number: rest.phone_number,
			city_id: Number(rest.city_id),
			township_id: Number(rest.township_id),
			address: rest.address,
			status: Number(rest.status),
		};
	} else {
		// Get existing customer
		customerData = await findById(Number(rest.customer_id));
	}

	const contractData = {
		customer_id: Number(rest.customer_id) || null,
		contract_payment_setting_id:
			Number(rest.contract_payment_setting_id) || null,
		invoice_setting_id: Number(rest.invoice_setting_id) || null,
		invoice_payment: rest.invoice_payment ?? null,
		contract_type: Number(rest.contract_type) ?? null,
		payment_type: Number(rest.payment_type) ?? null,
		payment_status: Number(rest.payment_status) ?? null,
		contract_amount: Number(rest.contract_amount) || 0,
		service_charge: Number(rest.service_charge) ?? null,
		total_amount: Number(rest.total_amount) || 0,
		down_payment: Number(rest.down_payment) || 0,
		down_payment_amount: Number(rest.down_payment_amount) || 0,
		monthly_installment_fee: Number(rest.monthly_installment_fee) || 0,
		cash_down: Number(rest.cash_down) || 0,
		cash_down_amount: Number(rest.cash_down_amount) || 0,
		remaining_amount: Number(rest.remaining_amount) || 0,
		discount_amount: Number(rest.discount_amount) || 0,
		discount_type: Number(rest.discount_type) || null,
		grand_total_amount: Number(rest.grand_total_amount) || 0,
		contract_name: rest.contract_name ?? null,
		start_date: rest.start_date ?? null,
		contract_file: uploadedFiles.contract_file ?? null,
		payment_method: Number(rest.payment_method) ?? null,
		booking_fee: Number(rest.booking_fee) || 0,
	};

	return {
		customerData,
		billingPersonData: parsedBillingPerson,
		contractProperties: parsedContractProperties,
		contractData,
		ten_percent_amount: Number(rest.ten_percent_amount) ?? 0,
		ninety_percent_amount: Number(rest.ninety_percent_amount) ?? 0,
	};
};

const handleFileUploads = async (files: any) => {
	const uploaded: { contract_file?: string; profile?: string } = {};

	if (files?.contract_file) {
		uploaded.contract_file = await uploadToS3(files.contract_file);
	}

	if (files?.profile) {
		uploaded.profile = await uploadToS3(files.profile);
	}

	return uploaded;
};

const uploadToS3 = async (file: any) => {
	const { data: fileBuffer, mimetype, name } = file;
	const filename = `${uuid()}-${name}`;
	await s3UploadImage(fileBuffer, mimetype, filename);
	return filename;
};
