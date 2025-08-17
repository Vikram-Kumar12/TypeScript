"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPaymentDetails = getPaymentDetails;
exports.processPayment = processPayment;
function getPaymentDetails() {
    console.log("Payment details fetched successfully");
}
function processPayment(amount) {
    if (amount <= 0) {
        console.log("Invalid payment amount");
        return;
    }
    console.log(`Payment of $${amount} processed successfully`);
}
//# sourceMappingURL=payment.js.map