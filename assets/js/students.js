
document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.getElementById('studentTableBody');
    if (!tableBody) return;

    let currentPage = 1;
    const rowsPerPage = 10;
    
    // Grab pagination controls mapped to HTML
    const paginationContainer = document.querySelector('.table-responsive').nextElementSibling;
    
    window.renderStudents = (searchQuery = '') => {
        let students = EduAdmin.collection('students');
        
        // Filter Logic
        if(searchQuery) {
            const q = searchQuery.toLowerCase();
            students = students.filter(s => s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.class.toLowerCase().includes(q));
        }

        const totalPages = Math.ceil(students.length / rowsPerPage);
        if (currentPage > totalPages && totalPages > 0) currentPage = totalPages;
        
        const start = (currentPage - 1) * rowsPerPage;
        const end = start + rowsPerPage;
        const paginatedData = students.slice(start, end);

        if (students.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:var(--text-muted); padding: 3rem;">No student records found.</td></tr>';
            paginationContainer.style.display = 'none';
            return;
        }

        paginationContainer.style.display = 'flex';

        tableBody.innerHTML = paginatedData.map(s => `
            <tr>
                <td style="color:var(--primary); font-family:monospace; font-weight:600;">${s.id}</td>
                <td style="font-weight:500;">${s.name}</td>
                <td><span class="badge badge-primary">${s.class}</span></td>
                <td>${s.age}</td>
                <td>${s.phone}</td>
                <td><span style="opacity:0.7; font-size:0.8rem;">${s.address.length > 25 ? s.address.substring(0,25) + '...' : s.address}</span></td>
                <td style="text-align:right;">
                    <button class="btn btn-outline btn-icon" style="border:none; margin-right:0.5rem;" onclick="editStudent('${s.id}')" title="Edit">✏️</button>
                    <button class="btn btn-outline btn-icon" style="border:none; color:#EF4444;" onclick="deleteStudent('${s.id}')" title="Delete">🗑️</button>
                </td>
            </tr>
        `).join('');

        // Rebuild Pagination UI
        paginationContainer.innerHTML = `
            <span style="font-size:0.875rem; color:var(--text-muted);">Displaying ${start + 1} to ${Math.min(end, students.length)} of ${students.length} records</span>
            <div style="display:flex; gap:0.5rem;">
                <button class="btn btn-outline" style="padding:0.4rem 1rem;" onclick="changePage(-1)" ${currentPage === 1 ? 'disabled' : ''}>Previous</button>
                <button class="btn btn-primary" style="padding:0.4rem 1rem;">${currentPage} / ${totalPages}</button>
                <button class="btn btn-outline" style="padding:0.4rem 1rem;" onclick="changePage(1)" ${currentPage === totalPages ? 'disabled' : ''}>Next</button>
            </div>
        `;
    };

    window.changePage = (dir) => {
        currentPage += dir;
        const searchVal = document.getElementById('searchStudent').value;
        renderStudents(searchVal);
        document.querySelector('.main-content').scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top on page change
    };

    renderStudents();

    document.getElementById('searchStudent').addEventListener('input', (e) => {
        currentPage = 1; // reset to 1 on search
        renderStudents(e.target.value);
    });

    // CRUD Ops
    window.deleteStudent = (id) => {
        if(confirm('Are you sure you want to permanently delete this student record?')) { EduAdmin.delete('students', id); renderStudents(); }
    };

    window.addStudent = () => {
        document.getElementById('modalTitle').innerText = 'New Enrollment';
        document.getElementById('studentForm').reset();
        document.getElementById('studentId').value = '';
        document.getElementById('studentModal').classList.add('active');
    };

    window.editStudent = (id) => {
        const student = EduAdmin.collection('students').find(s => s.id === id);
        if (!student) return;
        document.getElementById('modalTitle').innerText = 'Update Student Profile';
        document.getElementById('studentId').value = id;
        document.getElementById('sName').value = student.name;
        document.getElementById('sClass').value = student.class;
        document.getElementById('sAge').value = student.age;
        document.getElementById('sPhone').value = student.phone;
        document.getElementById('sAddress').value = student.address;
        document.getElementById('studentModal').classList.add('active');
    };

    document.querySelectorAll('.modal-close, .modal-cancel').forEach(btn => {
        btn.onclick = () => document.getElementById('studentModal').classList.remove('active');
    });

    document.getElementById('studentForm').onsubmit = (e) => {
        e.preventDefault();
        const id = document.getElementById('studentId').value;
        const data = {
            name: document.getElementById('sName').value,
            class: document.getElementById('sClass').value,
            age: document.getElementById('sAge').value,
            phone: document.getElementById('sPhone').value,
            address: document.getElementById('sAddress').value
        };

        if (id) EduAdmin.update('students', id, data);
        else EduAdmin.add('students', data);
        
        document.getElementById('studentModal').classList.remove('active');
        renderStudents(document.getElementById('searchStudent').value);
    };
});
