import React from "react";

export default function PaymentButton({ amount }) {
  const handlePayment = async () => {
    try {
      // Step 1: Create Order in Backend const response = await fetch(http://localhost:8080/create-order?amount=${amount}, {method: "POST"};

      const order = await response.json();

      // Step 2: Open Razorpay Checkout
      const options = {
        key: "rzp_test_VOpq4VJhX5k", // same KEY_ID from backend
        amount: order.amount, // amount in paise
        currency: order.currency,
        name: "Harini's Store",
        description: "Order Payment",
        order_id: order.id,
        handler: function (res) {
          alert("Payment Successful!");
          alert("Payment ID: " + res.razorpay_payment_id);
          alert("Order ID: " + res.razorpay_order_id);
          alert("Signature: " + res.razorpay_signature);
        },
        prefill: {
          name: "Harini",
          email: "harini@example.com",
          contact: "9876543210",
        },
        theme: {
          color: "#3399cc",
        },
      };

      const razorpayObject = new window.Razorpay(options);
      razorpayObject.open();
    } catch (error) {
      console.error("Payment error:", error);
    }
  };

  return (
    <button
      onClick={handlePayment}
      style={{
        padding: "10px 20px",
        backgroundColor: "green",
        color: "white",
        border: "none",
        cursor: "pointer",
      }}
    >
      Pay Now
    </button>
  );
}