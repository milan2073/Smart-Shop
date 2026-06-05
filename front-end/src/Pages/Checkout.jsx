import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShopContext } from '../Context/ShopContext'
import './CSS/Checkout.css'

const Checkout = () => {
  const navigate = useNavigate();
  const { getTotalCartAmount } = useContext(ShopContext);
  const [selectedPayment, setSelectedPayment] = useState('card');

  const handlePayment = () => {
    // TODO: Integrate with actual payment gateway
    alert(`Processing ${selectedPayment} payment...`);
  };

  return (
    <div className='checkout'>
      <div className='checkout-container'>
        <h1>Checkout</h1>
        
        <div className='checkout-content'>
          <div className='checkout-left'>
            <h2>Shipping Information</h2>
            <form className='checkout-form'>
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email" required />
              <input type="text" placeholder="Address" required />
              <input type="text" placeholder="City" required />
              <input type="text" placeholder="State" required />
              <input type="text" placeholder="Zip Code" required />
              <input type="tel" placeholder="Phone Number" required />
            </form>

            <h2>Payment Method</h2>
            <div className='payment-options'>
              <label className='payment-option'>
                <input 
                  type="radio" 
                  value="card" 
                  checked={selectedPayment === 'card'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                />
                <span>Credit/Debit Card</span>
              </label>
              <label className='payment-option'>
                <input 
                  type="radio" 
                  value="upi" 
                  checked={selectedPayment === 'upi'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                />
                <span>UPI</span>
              </label>
              <label className='payment-option'>
                <input 
                  type="radio" 
                  value="netbanking" 
                  checked={selectedPayment === 'netbanking'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                />
                <span>Net Banking</span>
              </label>
              <label className='payment-option'>
                <input 
                  type="radio" 
                  value="wallet" 
                  checked={selectedPayment === 'wallet'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                />
                <span>Digital Wallet</span>
              </label>
              <label className='payment-option'>
                <input 
                  type="radio" 
                  value="cod" 
                  checked={selectedPayment === 'cod'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                />
                <span>Cash on Delivery</span>
              </label>
            </div>

            {selectedPayment === 'card' && (
              <div className='card-details'>
                <input type="text" placeholder="Card Number" maxLength="16" required />
                <div className='card-row'>
                  <input type="text" placeholder="MM/YY" maxLength="5" required />
                  <input type="text" placeholder="CVV" maxLength="3" required />
                </div>
              </div>
            )}
          </div>

          <div className='checkout-right'>
            <h2>Order Summary</h2>
            <div className='order-summary'>
              <div className='summary-row'>
                <span>Subtotal</span>
                <span>${getTotalCartAmount()}</span>
              </div>
              <div className='summary-row'>
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className='summary-row'>
                <span>Tax</span>
                <span>${(getTotalCartAmount() * 0.1).toFixed(2)}</span>
              </div>
              <hr />
              <div className='summary-row total'>
                <span>Total</span>
                <span>${(getTotalCartAmount() * 1.1).toFixed(2)}</span>
              </div>
            </div>

            <button className='pay-button' onClick={handlePayment}>
              Pay ${(getTotalCartAmount() * 1.1).toFixed(2)}
            </button>
            <button className='continue-shopping' onClick={() => navigate('/')}>
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
