import React, { useState } from 'react';
import './TradeForm.css';

function TradeForm() {
    const [formData, setFormData] = useState({
        pair: 'USD/INR',
        amount: '',
        direction: 'buy',
        expiry: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Trade Executed:', formData);
        // later we’ll connect this to backend
    };

    return (
        <div className="trade-form">
            <h2>Manual Trade Execution</h2>
            <form onSubmit={handleSubmit}>
                <label>Trading Pair</label>
                <select name="pair" value={formData.pair} onChange={handleChange}>
                    <option value="USD/INR">USD/INR</option>
                    <option value="EUR/USD">EUR/USD</option>
                    <option value="BTC/USDT">BTC/USDT</option>
                </select>

                <label>Amount (₹)</label>
                <input type="number" name="amount" value={formData.amount} onChange={handleChange} required />

                <label>Direction</label>
                <div className="direction-options">
                    <label>
                        <input type="radio" name="direction" value="buy" checked={formData.direction === 'buy'} onChange={handleChange} />
                        Buy
                    </label>
                    <label>
                        <input type="radio" name="direction" value="sell" checked={formData.direction === 'sell'} onChange={handleChange} />
                        Sell
                    </label>
                </div>

                <label>Expiry Time (minutes)</label>
                <input type="number" name="expiry" value={formData.expiry} onChange={handleChange} required />

                <button type="submit">Execute Trade</button>
            </form>
        </div>
    );
}

export default TradeForm;
