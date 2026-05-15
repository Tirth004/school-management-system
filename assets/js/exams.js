
document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.querySelector('tbody');
    
    window.renderExams = () => {
        const exams = EduAdmin.collection('exams');
        if(exams.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:2rem;">No schedules found</td></tr>';
            return;
        }
        tableBody.innerHTML = exams.map(e => `
            <tr>
                <td style="font-weight:600;">${e.name}</td>
                <td>${e.class}</td>
                <td><span class="badge badge-primary">${e.subject}</span></td>
                <td>${e.date}</td>
                <td><span class="badge badge-warning">${e.status || 'Active'}</span></td>
                <td style="text-align:right;">
                    <a href="results.html" class="btn btn-outline" style="padding:0.4rem 1rem; text-decoration:none;">Process Marks</a>
                </td>
            </tr>
        `).join('');
    };

    if(tableBody) renderExams();

    window.addExam = () => {
        const classes = EduAdmin.collection('classes');
        document.getElementById('eClass').innerHTML = classes.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
        document.getElementById('examForm').reset();
        document.getElementById('examModal').classList.add('active');
    };

    document.getElementById('examForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        EduAdmin.add('exams', {
            name: document.getElementById('eName').value,
            class: document.getElementById('eClass').value,
            subject: document.getElementById('eSubject').value,
            date: document.getElementById('eDate').value,
            status: 'Scheduled'
        });
        document.getElementById('examModal').classList.remove('active');
        renderExams();
    });
});
