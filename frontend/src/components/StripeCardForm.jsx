import { useState } from 'react';
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { createPaymentIntent } from '../api/payments.js';

const cardStyles = {
  style: {
    base: {
      color: '#2a241e',
      fontFamily: '"Space Grotesk", "Helvetica Neue", Arial, sans-serif',
      fontSize: '16px',
      '::placeholder': { color: '#9a8775' }
    },
    invalid: {
      color: '#b3261e'
    }
  }
};

const StripeCardForm = ({ amount, campaignId, onSuccess, onError, onProcessing, disabled }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [cardName, setCardName] = useState('');
  const [localError, setLocalError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!stripe || !elements) {
      return;
    }
    if (!cardName.trim()) {
      setLocalError('Please enter the cardholder name.');
      return;
    }

    setLocalError('');
    onError?.('');
    setSubmitting(true);
    onProcessing?.(true);

    try {
      const { data } = await createPaymentIntent({ amount, campaignId });
      const cardElement = elements.getElement(CardElement);
      const { error, paymentIntent } = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: { name: cardName }
        }
      });

      if (error) {
        setLocalError(error.message || 'Payment failed.');
        onError?.(error.message || 'Payment failed.');
        return;
      }

      if (paymentIntent?.status === 'succeeded') {
        await onSuccess?.(paymentIntent);
      } else {
        setLocalError('Payment could not be completed.');
        onError?.('Payment could not be completed.');
      }
    } catch (err) {
      console.error(err);
      setLocalError('Payment failed. Please try again.');
      onError?.('Payment failed. Please try again.');
    } finally {
      setSubmitting(false);
      onProcessing?.(false);
    }
  };

  return (
    <div className="card-form">
      <label>Name on card</label>
      <input
        placeholder="Aarav Sharma"
        value={cardName}
        onChange={(e) => setCardName(e.target.value)}
        autoComplete="cc-name"
      />
      <label>Card details</label>
      <div className="stripe-field">
        <CardElement options={cardStyles} />
      </div>
      {localError && <p className="stripe-error">{localError}</p>}
      <button
        className="btn btn-primary"
        type="button"
        onClick={handleSubmit}
        disabled={disabled || submitting || !stripe}
      >
        {submitting ? 'Processing...' : `Pay $${Number(amount || 0).toFixed(2)}`}
      </button>
    </div>
  );
};

export default StripeCardForm;
