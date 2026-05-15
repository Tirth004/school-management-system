
document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.getElementById('teacherTableBody');
    if (!tableBody) return;

    let currentPage = 1;
    const rowsPerPage = 7;
    const paginationContainer = document.getElementById('teacherPagination');

    window.renderTeachers = () => {
        let teachers = EduAdmin.collection('teachers');
        
        const totalPages = Math.ceil(teachers.length / rowsPerPage);
        if (currentPage > totalPages && totalPages > 0) currentPage = totalPages;
        
        const start = (currentPage - 1) * rowsPerPage;
        const end = start + rowsPerPage;
        const paginatedData = teachers.slice(start, end);

        if (teachers.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:3rem;">No faculty records found</td></tr>';
            if(paginationContainer) paginationContainer.style.display = 'none';
            return;
        }

        if(paginationContainer) {
            paginationContainer.style.display = 'flex';
            paginationContainer.innerHTML = `
                <span style="font-size:0.875rem; color:var(--text-muted);">Displaying ${start + 1} to ${Math.min(end, teachers.length)} of ${teachers.length} records</span>
                <div style="display:flex; gap:0.5rem;">
                    <button class="btn btn-outline" style="padding:0.4rem 1rem;" onclick="changeTPage(-1)" ${currentPage === 1 ? 'disabled' : ''}>Prev</button>
                    <button class="btn btn-primary" style="padding:0.4rem 1rem;">${currentPage}</button>
                    <button class="btn btn-outline" style="padding:0.4rem 1rem;" onclick="changeTPage(1)" ${currentPage === totalPages ? 'disabled' : ''}>Next</button>
                </div>
            `;
        }

        tableBody.innerHTML = paginatedData.map(t => `
            <tr>
                <td style="color:var(--secondary); font-family:monospace; font-weight:600;">${t.id}</td>
                <td style="font-weight:500;">${t.name}</td>
                <td><span class="badge badge-success">${t.subject}</span></td>
                <td>${t.email}</td>
                <td>${t.phone}</td>
                <td style="text-align:right;">
                    <button class="btn btn-outline btn-icon" style="border:none; margin-right:0.5rem;" onclick="editTeacher('${t.id}')">✏️</button>
                    <button class="btn btn-outline btn-icon" style="border:none; color:#EF4444;" onclick="deleteTeacher('${t.id}')">🗑️</button>
                </td>
            </tr>
        `).join('');
    };

    window.changeTPage = (dir) => {
        currentPage += dir;
        renderTeachers();
        document.querySelector('.main-content').scrollTo({ top: 0, behavior: 'smooth' });
    };

    renderTeachers();

    window.deleteTeacher = (id) => {
        if(confirm('Terminate faculty record?')) { EduAdmin.delete('teachers', id); renderTeachers(); }
    };
    
    window.addTeacher = () => {
        document.getElementById('teacherForm').reset();
        document.getElementById('teacherId').value = '';
        document.getElementById('tModalTitle').innerText = 'Onboard Faculty';
        document.getElementById('teacherModal').classList.add('active');
    };

    window.editTeacher = (id) => {
        const teacher = EduAdmin.collection('teachers').find(t => t.id === id);
        if(!teacher) return;
        document.getElementById('teacherId').value = id;
        document.getElementById('tName').value = teacher.name;
        document.getElementById('tSubject').value = teacher.subject;
        document.getElementById('tEmail').value = teacher.email;
        document.getElementById('tPhone').value = teacher.phone;
        document.getElementById('tModalTitle').innerText = 'Update Faculty Record';
        document.getElementById('teacherModal').classList.add('active');
    };

    document.getElementById('teacherForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('teacherId').value;
        const data = {
            name: document.getElementById('tName').value,
            subject: document.getElementById('tSubject').value,
            email: document.getElementById('tEmail').value,
            phone: document.getElementById('tPhone').value
        };

        if (id) EduAdmin.update('teachers', id, data);
        else EduAdmin.add('teachers', data);
        
        document.getElementById('teacherModal').classList.remove('active');
        renderTeachers();
    });
});
