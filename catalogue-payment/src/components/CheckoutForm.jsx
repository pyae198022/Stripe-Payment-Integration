import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useState } from "react";
import './CheckoutForm.css';

export default function CheckoutForm({clientSecret, amount}) {

    const stripe = useStripe()
    const element = useElements()

    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState(null)

    const cardOptions = {
        style: {
            base: {
                color: '#0f172a',
                fontSize: '16px',
                '::placeholder': { color: '#9ca3af' }
            },
            invalid: { color: '#b91c1c' }
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage("")

        if(!stripe || !element) {
            setMessage("Stripe is not ready")
            return
        }

        setLoading(true)
        const cardElement = element.getElement(CardElement)

        const {error, paymentIntent} = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {card: cardElement}
        })

        if(error) {
            setMessage(error.message)
            setLoading(false)
            return
        }

        if(paymentIntent && paymentIntent.status === "succeeded") {
            setMessage("Payment Success")
        } else {
            setMessage(`Payment Intent ${paymentIntent.status}`)
        }
        setLoading(false)
    }

    return (
        <form className="checkout-form" onSubmit={handleSubmit}>
            <div className="checkout-header">
                <h3>Card Payment</h3>
                <div className="checkout-amount">{`$${(amount/100).toFixed(2)}`}</div>
            </div>

            <div className="card-field" aria-label="Card details">
                <CardElement options={cardOptions} />
            </div>

            <div className="submit-row">
                <button type="submit" className="btn" disabled={loading || !clientSecret}>
                    {loading ? "Processing.." : `Pay $${(amount/100).toFixed(2)}`}
                </button>
                {message && <div className={`message ${message.includes('Success') ? 'success' : 'error'}`}>{message}</div>}
            </div>
        </form>
    )
}