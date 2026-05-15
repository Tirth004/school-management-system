
document.addEventListener('DOMContentLoaded', () => {
    
    // Automatically populate the timetable select dropdown based on database
    const cohortSelect = document.querySelector('select');
    if(cohortSelect) {
        const classes = EduAdmin.collection('classes');
        cohortSelect.innerHTML = classes.map(c => `<option value="${c.name}">Cohort: ${c.name}</option>`).join('');
    }

    const renderTable = (cohortName) => {
        const tableBody = document.querySelector('tbody');
        if (!tableBody) return;
        
        // We clean the "Cohort: 10A" to "10A"
        const cleanName = cohortName.replace('Cohort: ', '').trim();
        EduAdmin.showToast('Compiling Standard Timetable Array for ' + cleanName);
        
        let html = '';
        const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Literature', 'History', 'Comp. Sci.', 'Economics', 'Physical Ed'];
        // Fetch teachers dynamically from DB to assign realistic names
        const teachersDB = EduAdmin.collection('teachers');
        const defaultTeachers = teachersDB.length > 0 ? teachersDB.map(t => t.name) : ['Dr. Jones', 'Sarah Wilson', 'Prof. Smith', 'Mr. White', 'Mrs. Doe'];
        const colors = ['primary', 'success', 'warning', 'danger'];
        
        const times = ['08:00 - 09:30', '09:30 - 11:00', '11:30 - 13:00', '14:00 - 15:30'];
        
        times.forEach((t, i) => {
            html += `<tr><td style="font-weight:700; color:var(--text-muted); background:var(--bg-base); vertical-align:middle; width:12%; border-right:2px solid var(--border);">${t.replace(' - ', '<br>-<br>')}</td>`;
            
            // Generate standard blocks
            for(let j=0; j<5; j++) {
                // To ensure the timetable is deterministic (the same layout every time for 10A vs 10B), we seed based on name length and positions
                const seed = cleanName.charCodeAt(0) + j + i * 5;
                const sub = subjects[seed % subjects.length];
                const tch = defaultTeachers[(seed + 3) % defaultTeachers.length];
                const clr = colors[(seed + 1) % colors.length];
                
                html += `<td style="padding:0.6rem;">
                    <div style="background:var(--bg-base); border-top:4px solid var(--${clr==='success'?'secondary':clr}); padding:1rem; border-radius:8px; text-align:center; transition:var(--transition); cursor:pointer; box-shadow:0 4px 6px -1px rgba(0,0,0,0.02);" onmouseover="this.style.transform='translateY(-4px)'; this.style.boxShadow='0 10px 15px -3px rgba(0,0,0,0.05)';" onmouseout="this.style.transform='none'; this.style.boxShadow='0 4px 6px -1px rgba(0,0,0,0.02)';">
                        <div style="font-weight:800; font-size:0.95rem; color:var(--text-main); margin-bottom:0.25rem;">${sub}</div>
                        <small style="color:var(--text-muted); font-size:0.75rem; font-weight:600;">${tch}</small>
                        <div style="margin-top:0.5rem; display:inline-block; padding:0.1rem 0.5rem; background:rgba(0,0,0,0.05); border-radius:10px; font-size:0.6rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px;">Room ${(seed % 30) + 100}</div>
                    </div>
                </td>`;
            }
            html += '</tr>';
            
            // Insert Break Time
            if (i === 1) {
                html += `<tr style="background:rgba(239, 68, 68, 0.05);"><td colspan="6" style="padding:0.75rem;"><div style="border-radius:6px; padding:0.5rem; text-align:center; font-weight:800; color:#EF4444; letter-spacing:4px; text-transform:uppercase;">Assembly & Lunch Interval</div></td></tr>`;
            }
        });
        
        tableBody.innerHTML = html;
        // Fix CSS specificity override for darkmode tables
        tableBody.parentElement.style.borderCollapse = 'separate';
        tableBody.parentElement.style.borderSpacing = '0 0.5rem';
    };

    if (cohortSelect) {
        cohortSelect.addEventListener('change', (e) => {
            renderTable(e.target.value);
        });
        // Render initial select value
        setTimeout(() => { if(cohortSelect.value) renderTable(cohortSelect.value) }, 200);
    }
});
