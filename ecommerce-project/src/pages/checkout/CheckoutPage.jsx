import "./CheckoutPage.css";
import "./checkout-header.css";
import { PaymentSummary } from "./PaymentSummary";
import { CheckoutHeaders } from "./CheckoutHeaders";
import { OrderSummary } from "./OrderSummary";
import { useEffect, useState } from "react";
import axios from "axios";

export function CheckOutPage({ cart }) {
  const [deliveryOptions, setdeliveryOption] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);
  useEffect(() => {
    axios
      .get("/api/delivery-options?expand=estimatedDeliveryTime")
      .then((response) => {
        setdeliveryOption(response.data);
      });
    axios.get("/api/payment-summary").then((response) => {
      setPaymentSummary(response.data);
    });
  }, []);
  return (
    <>
      <title>Checkout</title>
      <CheckoutHeaders />

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} />

          <PaymentSummary paymentSummary={paymentSummary} />
        </div>
      </div>
    </>
  );
}
