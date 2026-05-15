/**
 * Financial Management Module - Functional Elite Edition
 */
import { Database } from '../data/database.js';

export const FeesModule = {
    render() {
        const fees = Database.getCollection('fees');
        return `
            <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:2rem;">
                <div>
                    <h3 style="font-family:'Outfit'; font-size:1.5rem; margin-bottom:0.25rem;">Financial Accounting</h3>
                    <p style="color:var(--text-dim); font-size:0.875rem;">Monitor tuition payments and school operational revenue</p>
                </div>
                <button class="btn-elite" id="addFeeBtn">
                    <span style="font-size:1.2rem; margin-right:0.5rem;">+</span> Process Payment
                </button>
            </div>

            <div class="glass-card" style="padding:0;">
                <div style="padding:1.5rem 2rem; border-bottom:1px solid var(--glass-border);">
                    <h4 style="font-size:1rem; opacity:0.8;">Recent Transactions (${fees.length})</h4>
                </div>
                <div style="padding:1rem 2rem 2rem;">
                    <table class="elite-table">
                        <thead>
                            <tr>
                                <th>TRANSACTION REF</th>
                                <th>STUDENT NAME</th>
                                <th>AMOUNT</th>
                                <th>DATE</th>
                                <th>STATUS</th>
                                <th style="text-align:right;">OPERATIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this.renderRows(fees)}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    renderRows(fees) {
        if (fees.length === 0) return '<tr><td colspan="6" style="text-align: center; padding: 4rem; color: var(--text-dim);">No financial records found.</td></tr>';
        
        return fees.map(f => `
            <tr>
                <td style="font-family:monospace; color:var(--primary);">#TXN-${f.id.slice(-6).toUpperCase()}</td>
                <td style="font-weight:600;">${f.studentName}</td>
                <td style="font-family:'Outfit'; font-weight:700;">$${parseFloat(f.amount).toLocaleString()}</td>
                <td>${f.date}</td>
                <td>
                    <span style="background:rgba(16, 185, 129, 0.1); color:#10b981; padding:0.4rem 0.75rem; border-radius:8px; font-size:0.75rem; font-weight:700;">
                        SUCCESSFUL
                    </span>
                </td>
                <td style="text-align:right;">
                    <button class="btn-elite" style="padding:0.4rem 0.8rem; box-shadow:none; background:rgba(255,255,255,0.05);">Receipt</button>
                </td>
            </tr>
        `).join('');
    }
};
