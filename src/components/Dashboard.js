import React from 'react';
import './Dashboard.css';
import TradeForm from './TradeForm';
import LiveChart from './LiveChart';


function Dashboard() {
    return (
        <div className="dashboard">
            <h1>Dashboard</h1>

            <div className="widgets">
                <div className="card status">
                    <h3>Bot Status</h3>
                    <p>Connected ✅</p>
                </div>

                <div className="card pnl">
                    <h3>Total P&L</h3>
                    <p>₹ 12,350</p>
                </div>

                <div className="card winloss">
                    <h3>Win / Loss</h3>
                    <p>18 / 5</p>
                    <p>Success Rate: 78%</p>
                </div>
            </div>

            <div className="trading-history">
                <h2>Trading History</h2>
                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Pair</th>
                            <th>Direction</th>
                            <th>Amount</th>
                            <th>Result</th>
                            <th>Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>USD/INR</td>
                            <td>Buy</td>
                            <td>₹500</td>
                            <td style={{ color: 'green' }}>Win</td>
                            <td>2025-08-01 10:12</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>EUR/USD</td>
                            <td>Sell</td>
                            <td>₹400</td>
                            <td style={{ color: 'red' }}>Loss</td>
                            <td>2025-08-01 10:18</td>
                        </tr>
                    </tbody>
                </table>
                <TradeForm />
                <LiveChart />


            </div>
        </div>
    );
}

export default Dashboard;
