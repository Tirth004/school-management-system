
document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.getElementById('feesTableBody');
    if (!tableBody) return;

    window.renderFees = () => {
        const fees = EduAdmin.collection('fees');
        if (fees.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="6" style="text-align:center;">No financial records.</td></tr>';
            return;
        }

        tableBody.innerHTML = fees.map(f => `
            <tr>
                <td><strong>#${f.receipt}</strong></td>
                <td>${f.student}</td>
                <td style="font-size:1.1rem; font-weight:700;">$${f.amount}</td>
                <td>${f.date}</td>
                <td><span class="badge badge-success">${f.status}</span></td>
                <td>
                    <button class="btn btn-outline" style="padding:0.25rem 0.5rem;" onclick="window.print()">Receipt</button>
                </td>
            </tr>
        `).join('');
    };

    renderFees();

    window.addFee = () => {
        document.getElementById('feeForm').reset();
        document.getElementById('feeModal').classList.add('active');
    };

    document.getElementById('feeForm').onsubmit = (e) => {
        e.preventDefault();
        const data = {
            receipt: 'INV-' + Math.floor(Math.random()*10000),
            student: document.getElementById('fStudent').value,
            amount: document.getElementById('fAmount').value,
            date: new Date().toISOString().split('T')[0],
            status: 'Paid'
        };
        EduAdmin.add('fees', data);
        document.getElementById('feeModal').classList.remove('active');
        renderFees();
    };
});
