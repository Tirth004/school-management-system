
document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.getElementById('classTableBody');
    if (!tableBody) return;

    window.renderClasses = () => {
        const classes = EduAdmin.collection('classes');
        const students = EduAdmin.collection('students');
        
        if (classes.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="4" style="text-align:center;">No unit configurations found.</td></tr>';
            return;
        }

        tableBody.innerHTML = classes.map(c => {
            const count = students.filter(s => s.class === c.name).length;
            return `
            <tr>
                <td><strong>${c.name}</strong></td>
                <td>${c.teacher}</td>
                <td><span class="badge badge-primary">${count} / ${c.students}</span></td>
                <td>
                    <button class="btn btn-outline" style="padding:0.25rem 0.5rem;" onclick="viewClass('${c.id}')">Examine</button>
                    <button class="btn btn-danger" style="padding:0.25rem 0.5rem;" onclick="deleteClass('${c.id}')">Remove</button>
                </td>
            </tr>
        `}).join('');
    };

    renderClasses();

    window.addClass = () => {
        const teachers = EduAdmin.collection('teachers');
        const select = document.getElementById('cTeacher');
        select.innerHTML = teachers.map(t => `<option value="${t.name}">${t.name}</option>`).join('');
        document.getElementById('classForm').reset();
        document.getElementById('classId').value = '';
        document.getElementById('classModal').classList.add('active');
    };

    document.getElementById('closeClassModal').onclick = () => document.getElementById('classModal').classList.remove('active');

    document.getElementById('classForm').onsubmit = (e) => {
        e.preventDefault();
        const id = document.getElementById('classId').value;
        const data = {
            name: document.getElementById('cName').value,
            teacher: document.getElementById('cTeacher').value,
            students: parseInt(document.getElementById('cCapacity').value) || 30
        };

        if (id) EduAdmin.update('classes', id, data);
        else EduAdmin.add('classes', data);
        
        document.getElementById('classModal').classList.remove('active');
        renderClasses();
    };

    window.deleteClass = (id) => {
        if(confirm('Delete this cohort configuration?')) { EduAdmin.delete('classes', id); renderClasses(); }
    };

    window.viewClass = (id) => {
        const cls = EduAdmin.collection('classes').find(c => c.id === id);
        if(!cls) return;
        const students = EduAdmin.collection('students').filter(s => s.class === cls.name);
        
        const panel = document.getElementById('classDetailPanel');
        panel.style.display = 'block';
        panel.innerHTML = `
            <div style="display:flex; justify-content:space-between; margin-bottom:1.5rem;">
                <h3 style="font-weight:600;">Cohort Diagnostics: ${cls.name}</h3>
                <button class="btn btn-outline" onclick="document.getElementById('classDetailPanel').style.display='none'">Close</button>
            </div>
            <p style="color:var(--text-muted); margin-bottom:1.5rem;">Lead Faculty: ${cls.teacher} <br> Registered Occupancy: ${students.length} / ${cls.students}</p>
            <div style="padding:1rem; background:rgba(16,185,129,0.1); border-radius:8px; color:var(--text-main); font-weight:500; text-align:center;">
                Systems Operational
            </div>
        `;
        panel.scrollIntoView({ behavior: 'smooth' });
    };
});
