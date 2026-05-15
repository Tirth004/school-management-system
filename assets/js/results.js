
document.addEventListener('DOMContentLoaded', () => {
    const classSel = document.getElementById('rClass');
    const examSel = document.getElementById('rExam');
    const tableBody = document.querySelector('tbody');

    if(classSel && examSel) {
        const classes = EduAdmin.collection('classes');
        const exams = EduAdmin.collection('exams');
        classSel.innerHTML = classes.map(c => `<option value="${c.name}">Cohort: ${c.name}</option>`).join('');
        examSel.innerHTML = exams.map(e => `<option value="${e.id}">${e.name}</option>`).join('');
    }

    const calculateGrade = (score) => {
        if(score >= 90) return { l: 'A+', m: 'Cum Laude', c: 'success' };
        if(score >= 80) return { l: 'A', m: 'Excellent', c: 'success' };
        if(score >= 70) return { l: 'B', m: 'Proficient', c: 'primary' };
        if(score >= 60) return { l: 'C', m: 'Average', c: 'warning' };
        return { l: 'F', m: 'Remedial', c: 'danger' };
    };

    window.generateResults = () => {
        const cohort = classSel.value;
        const students = EduAdmin.collection('students').filter(s => s.class === cohort);
        
        EduAdmin.showToast('Synthesizing evaluation metrics for ' + cohort);
        
        if(students.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="6" style="text-align:center;">No linked students found.</td></tr>';
            return;
        }

        // Generate deterministic randomized results based on student name length so they don't fluctuate
        tableBody.innerHTML = students.map(s => {
            const seed = s.name.length * 7;
            const max = parseInt(examSel.value.replace(/D/g,'')) || 500; 
            const realMax = max < 100 ? 500 : max; // fallback max
            const scorePercent = 60 + (seed % 40); // 60 to 99 range
            const absoluteScore = Math.floor((scorePercent/100) * 500);
            const g = calculateGrade(scorePercent);

            return `
            <tr>
                <td style="font-family:monospace; font-weight:600; color:var(--text-muted);">${s.id}</td>
                <td style="font-weight:600;">${s.name}</td>
                <td>${absoluteScore} / 500</td>
                <td>
                    <div style="display:flex; align-items:center; gap:0.5rem; width:150px;">
                        <span style="font-weight:600; font-size:0.875rem;">${scorePercent.toFixed(1)}%</span> 
                        <div style="flex:1; height:4px; background:var(--bg-base); border-radius:2px;">
                            <div style="width:${scorePercent}%; height:100%; background:var(--${g.c === 'success'?'secondary':g.c}); border-radius:2px;"></div>
                        </div>
                    </div>
                </td>
                <td><span class="badge badge-${g.c}" style="font-size:0.8rem; padding:0.3rem 0.8rem;">${g.l}</span></td>
                <td style="color:var(--${g.c === 'success'?'secondary':g.c}); font-weight:700;">${g.m}</td>
            </tr>
            `;
        }).join('');
    };

    // Auto generate on load if possibilities exist
    setTimeout(() => { if(classSel && classSel.value) generateResults(); }, 500);
});
