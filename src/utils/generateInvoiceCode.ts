import db from "../config/knex";
import prisma from "../config/prismaClient";
export const generateInvoiceCode = async (invoice_setting_id: number) => {
	// Get invoice setting
	const invoiceSetting = await prisma.invoice_setting.findUnique({
		where: { id: invoice_setting_id },
	});

	if (!invoiceSetting) {
		throw new Error("Invoice setting not found.");
	}

	const prefix = invoiceSetting.number_prefix ?? "INV";
	const padding = invoiceSetting.number_padding_left_zeros ?? 6;

	// Get the last invoice with this prefix
	const lastInvoice = await prisma.invoice.findFirst({
		where: {
			invoice_code: {
				startsWith: prefix,
			},
		},
		orderBy: { id: "desc" },
	});

	let nextNumber = 1;
	if (lastInvoice?.invoice_code) {
		const match = lastInvoice.invoice_code.match(
			new RegExp(`^${prefix}(\\d+)$`),
		);
		if (match) {
			nextNumber = Number.parseInt(match[1]) + 1;
		}
	}

	const invoiceCode = `${prefix}${nextNumber.toString().padStart(padding, "0")}`;

	return invoiceCode;
};

export const generateInvoiceCodeWithKnex = async (id: any) => {
	return await db.transaction(async (trx) => {
		console.log(id);
		// 1. Get invoice_setting by ID
		// const setting = await trx("invoice_setting").where("id", id).first();
		const setting = await trx("invoice_setting")
			.where("number_prefix", id)
			.first();
		console.log("setting : ", setting);
		if (!setting) throw new Error("Invoice setting not found");

		const number_prefix = setting.number_prefix;
		const padding = 7; // fixed length (e.g., INV0000001)

		// 2. Get or initialize invoice_sequence
		const sequence = await trx("invoice_sequence")
			.where("type", number_prefix)
			.first();

		let currentNumber: number;

		if (!sequence) {
			currentNumber = 1;
			await trx("invoice_sequence").insert({
				type: number_prefix,
				current_number: 2,
			});
		} else {
			currentNumber = sequence.current_number;
			await trx("invoice_sequence")
				.where("type", number_prefix)
				.update({ current_number: currentNumber + 1 });
		}

		// 3. Generate invoice code
		const paddedNumber = String(currentNumber).padStart(padding, "0");
		const invoiceCode = `${number_prefix}${paddedNumber}`;

		return invoiceCode;
	});
};
