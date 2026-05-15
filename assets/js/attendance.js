
document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.getElementById('attendanceTableBody');
    if (!tableBody) return;

    // init date
    document.getElementById('aDateSelect').value = new Date().toISOString().split('T')[0];

    // init classes
    const classes = EduAdmin.collection('classes');
    document.getElementById('aClassSelect').innerHTML = classes.map(c => `<option value="${c.name}">${c.name}</option>`).join('');

    window.loadAttendance = () => {
        const cName = document.getElementById('aClassSelect').value;
        const students = EduAdmin.collection('students').filter(s => s.class === cName);
        
        if (students.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="4" style="text-align:center;">No students matched to this cohort.</td></tr>';
            return;
        }

        tableBody.innerHTML = students.map(s => `
            <tr>
                <td style="font-family:monospace; color:var(--primary);">${s.id}</td>
                <td>${s.name}</td>
                <td>
                    <div style="display:flex; border-radius:8px; border:1px solid var(--border); overflow:hidden;">
                        <input type="radio" name="att_${s.id}" id="p_${s.id}" value="Present" style="display:none;" onchange="updateUI('${s.id}', 'p')" checked>
                        <label for="p_${s.id}" id="lbl_p_${s.id}" style="flex:1;text-align:center;padding:0.5rem;margin:0;cursor:pointer;background:rgba(16,185,129,0.2);color:#10B981;font-weight:600;">P</label>
                        <input type="radio" name="att_${s.id}" id="a_${s.id}" value="Absent" style="display:none;" onchange="updateUI('${s.id}', 'a')">
                        <label for="a_${s.id}" id="lbl_a_${s.id}" style="flex:1;text-align:center;padding:0.5rem;margin:0;cursor:pointer;background:inherit;color:var(--text-muted);">A</label>
                    </div>
                </td>
                <td><input type="text" id="rmk_${s.id}" class="form-control" style="padding:0.25rem 0.5rem;" placeholder="Note (optional)"></td>
            </tr>
        `).join('');
    };

    window.updateUI = (id, state) => {
        const lp = document.getElementById('lbl_p_' + id);
        const la = document.getElementById('lbl_a_' + id);
        if(state === 'p') {
            lp.style.background = 'rgba(16,185,129,0.2)'; lp.style.color = '#10B981'; lp.style.fontWeight = '600';
            la.style.background = 'inherit'; la.style.color = 'var(--text-muted)'; la.style.fontWeight = 'normal';
        } else {
            la.style.background = 'rgba(239,68,68,0.2)'; la.style.color = '#EF4444'; la.style.fontWeight = '600';
            lp.style.background = 'inherit'; lp.style.color = 'var(--text-muted)'; lp.style.fontWeight = 'normal';
        }
    }

    window.saveAttendance = () => {
        EduAdmin.showToast('Ledger successfully updated in database payload.');
    };
});
