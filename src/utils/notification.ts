const admin = require("firebase-admin");
const serviceAccount = require("../config/firebase.json");

admin.initializeApp({
	credential: admin.credential.cert(serviceAccount),
});

export const sendNotification = async (
	token: string,
	title: string,
	body: any,
) => {
	const message = {
		notification: {
			title,
			body: String(body),
		},
		token, // FCM
	};
	console.log("message", message);
	try {
		const response = await admin.messaging().send(message);
		console.log("Notification sent successfully:", response);
	} catch (error) {
		console.error("Error sending notification:", error);
	}
};
