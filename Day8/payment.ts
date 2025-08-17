export function getPaymentDetails(){
    console.log("Payment details fetched successfully");
}

export function processPayment(amount: number) {
    if (amount <= 0) {
        console.log("Invalid payment amount");
        return;
    }
    console.log(`Payment of $${amount} processed successfully`);
}