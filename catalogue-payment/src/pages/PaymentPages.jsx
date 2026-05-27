
import { loadStripe } from "@stripe/stripe-js";
import { useState } from "react";
import { createPaymentIntent } from "../api/payment-api";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "../components/CheckoutForm";

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PK);

export function PaymentPages () {

    const [amount, setAmount] = useState(0);
    const [loading, setLoading] = useState(false);
    const [clientSecret, setClientSecret] = useState('');

    const handlePayment = async () => {

        if(!amount || amount <= 0) {
            alert("Please enter a valid amount.");
            return;
        }
        
        const convertedAmount = Math.round(Number(amount) * 100);
        setLoading(true);

        try{
            const response = await createPaymentIntent({
                amount: convertedAmount,
                currency: "USD",
                description: "Payment for order"
            })

            setClientSecret(response.data.clientSecret);
            setAmount(convertedAmount)
        }catch(error) {
            console.error("Error creating payment intent:", error);
            alert("Failed to create payment intent. Please try again.");
        }finally {
            setLoading(false);
        }
    }
        return (
                <div className="payment-page">
                    <div className="payment-card">
                        <h2>Checkout</h2>
                        <p className="lead">Quick payment — secure and fast. Enter the amount you want to pay in USD.</p>

                        <div className="field-row">
                            <label htmlFor="card-element">Enter Amount (USD)</label>
                            <input id="card-element" type="number" placeholder="Enter amount.." value={amount} onChange={(e) => setAmount(e.target.value)} className="input-tag"/>
                        </div>

                        <button className="btn" onClick={handlePayment} disabled={loading}>{loading ? "Preparing Payment..." : "Pay Now"}</button>

                        <div className="meta-row">
                            <span>Currency: USD</span>
                            <span>{clientSecret ? 'Ready to confirm' : 'Preparing...'}</span>
                        </div>
                        {clientSecret && (
                        <Elements stripe={stripePromise} options={{ clientSecret }}>
                            <CheckoutForm clientSecret={clientSecret} amount={amount} />
                        </Elements>
                        )}
                    </div>
                </div>
        )
}