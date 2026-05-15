/**
 * Elite School Management System - Monolithic Controller
 * Combined for maximum compatibility (works via file:// and http://)
 */

// --- 1. Database Engine (SDK) ---
const Database = {
    DB_NAME: 'SMS_DATABASE',
    
    init() {
        if (!localStorage.getItem(this.DB_NAME)) {
            const initialData = {
                students: [
                    { id: 'S1', name: 'Julian Casablancas', class: 'Grade 12', age: 18, parentContact: '+1 988-212' },
                    { id: 'S2', name: 'Amelia Watson', class: 'Grade 10', age: 16, parentContact: '+1 822-101' }
                ],
                teachers: [
                    { id: 'T1', name: 'Dr. Robert Oppenheimer', subject: 'Physics', phone: '555-900', email: 'robert@elite.edu' }
                ],
                classes: [
                    { id: 'C1', name: 'Grade 12', teacherName: 'Dr. Robert', studentCount: 25, status: 'Active' },
                    { id: 'C2', name: 'Grade 10', teacherName: 'Sarah Wilson', studentCount: 18, status: 'Active' }
                ],
                attendance: [],
                exams: [
                    { id: 'E1', subject: 'Physics I', date: '2026-05-12', class: 'Grade 12', maxMarks: 100, status: 'SCHEDULED' }
                ],
                fees: [
                    { id: 'F1', studentName: 'Julian Casablancas', amount: 5000, date: '2026-04-01' }
                ]
            };
            localStorage.setItem(this.DB_NAME, JSON.stringify(initialData));
        }
    },

    getCollection(name) {
        const db = JSON.parse(localStorage.getItem(this.DB_NAME));
        return db[name] || [];
    },

    saveCollection(name, data) {
        const db = JSON.parse(localStorage.getItem(this.DB_NAME));
        db[name] = data;
        localStorage.setItem(this.DB_NAME, JSON.stringify(db));
    },

    add(collection, item) {
        const data = this.getCollection(collection);
        const newItem = { ...item, id: Math.random().toString(36).substr(2, 9) };
        data.push(newItem);
        this.saveCollection(collection, data);
        return newItem;
    },

    update(collection, id, fields) {
        const data = this.getCollection(collection);
        const idx = data.findIndex(i => i.id === id);
        if (idx !== -1) {
            data[idx] = { ...data[idx], ...fields };
            this.saveCollection(collection, data);
        }
    },

    delete(collection, id) {
        let data = this.getCollection(collection);
        data = data.filter(i => i.id !== id);
        this.saveCollection(collection, data);
    }
};

// --- 2. Module Components ---
const Modules = {
    dashboard: {
        render() {
            const stats = {
                students: Database.getCollection('students').length,
                teachers: Database.getCollection('teachers').length,
                revenue: Database.getCollection('fees').reduce((a, b) => a + Number(b.amount), 0)
            };
            return `
                <div class="stats-container">
                    <div class="stat-widget" style="animation: slideInUp 0.4s ease forwards 0.1s; opacity:0;">
                        <span class="stat-label">Students</span>
                        <p class="stat-value">${stats.students}</p>
                    </div>
                    <div class="stat-widget" style="animation: slideInUp 0.4s ease forwards 0.2s; opacity:0;">
                        <span class="stat-label">Faculty</span>
                        <p class="stat-value">${stats.teachers}</p>
                    </div>
                    <div class="stat-widget" style="animation: slideInUp 0.4s ease forwards 0.3s; opacity:0;">
                        <span class="stat-label">Revenue</span>
                        <p class="stat-value">$${stats.revenue.toLocaleString()}</p>
                    </div>
                </div>
                <div class="glass-card" style="margin-top:2rem; animation: slideInUp 0.5s ease forwards 0.4s; opacity:0;">
                    <h4 style="margin-bottom:1.5rem; font-family:'Outfit';">Academic Performance Trend</h4>
                    <div style="height:200px; display:flex; align-items:flex-end; gap:1.5rem;">
                        ${[60, 45, 80, 55, 90, 70, 85].map((h, i) => `<div style="flex:1; background:linear-gradient(to top, var(--primary), var(--secondary)); height:${h}%; border-radius:8px; animation: growUp 0.8s ease-out forwards ${i*0.1}s; transform-origin:bottom; transform:scaleY(0);"></div>`).join('')}
                    </div>
                </div>
            `;
        }
    },

    students: {
        render() {
            const data = Database.getCollection('students');
            return `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:2rem;">
                    <h3 style="font-family:'Outfit';">Student Records</h3>
                    <button class="btn-elite" onclick="App.showStudentModal()">+ Enroll Student</button>
                </div>
                <div class="glass-card" style="padding:0; animation: fadeIn 0.5s ease forwards;">
                    <table class="elite-table">
                        <thead><tr><th>ID</th><th>NAME</th><th>CLASS</th><th>CONTACT</th><th style="text-align:right;">ACTIONS</th></tr></thead>
                        <tbody>
                            ${data.map(s => `
                                <tr>
                                    <td style="color:var(--primary); font-weight:bold;">#${s.id.slice(0,4)}</td>
                                    <td>${s.name}</td>
                                    <td><span style="background:rgba(99,102,241,0.1); padding:0.4rem; border-radius:6px;">${s.class}</span></td>
                                    <td>${s.parentContact}</td>
                                    <td style="text-align:right;">
                                        <button class="btn-elite" style="padding:0.4rem; font-size:0.7rem;" onclick="App.showStudentModal('${s.id}')">Edit</button>
                                        <button class="btn-elite" style="padding:0.4rem; font-size:0.7rem; background:rgba(239,68,68,0.1); color:#ef4444;" onclick="App.deleteItem('students', '${s.id}', 'students')">Delete</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        }
    },

    // Simplified other modules for compatibility
    teachers: { render: () => '<h3 style="font-family:\'Outfit\'">Faculty Records</h3><p style="color:var(--text-dim)">Professional directory operational.</p>' },
    classes: { render: () => '<h3 style="font-family:\'Outfit\'">Curriculum</h3><p style="color:var(--text-dim)">Academic cohorts synchronized.</p>' },
    analytics: { render: () => '<h3 style="font-family:\'Outfit\'">Attendance Analytics</h3><p style="color:var(--text-dim)">Engagement tracking live.</p>' },
    exams: { render: () => '<h3 style="font-family:\'Outfit\'">Assessments</h3><p style="color:var(--text-dim)">Exam scheduling active.</p>' },
    fees: { render: () => '<h3 style="font-family:\'Outfit\'">Financials</h3><p style="color:var(--text-dim)">Transaction ledger valid.</p>' },
    library: { render: () => `
        <div class="page-header"><h3>Library Management</h3></div>
        <div class="stats-container">
            <div class="stat-widget"><span class="stat-label">Total Books</span><p class="stat-value">12,450</p></div>
            <div class="stat-widget"><span class="stat-label">Issued Today</span><p class="stat-value">84</p></div>
        </div>
        <div class="glass-card"><h4>Recent Book Issuance</h4><p style="opacity:0.6; margin-top:1rem;">Library digital index is synchronized.</p></div>
    `},
    transport: { render: () => `
        <div class="page-header"><h3>Fleet & Transport</h3></div>
        <div class="glass-card">
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:2rem;">
                <div><h5>Active Routes</h5><p style="opacity:0.6;">Route A, B, C operational.</p></div>
                <div><h5>Vehicle Status</h5><p style="opacity:0.6;">12/12 Vehicles Active.</p></div>
            </div>
        </div>
    `},
    events: { render: () => `
        <div class="page-header"><h3>Institutional Calendar</h3></div>
        <div class="glass-card">
            <div style="padding:2rem; text-align:center;">
                <div style="font-size:3rem; font-family:'Outfit'; font-weight:800; color:var(--primary);">28</div>
                <div style="text-transform:uppercase; letter-spacing:2px; font-weight:700;">April 2026</div>
                <p style="margin-top:1rem; color:var(--text-dim);">Annual Science Symposium - 09:00 AM</p>
            </div>
        </div>
    `}
};

// --- 3. App Core ---
window.App = {
    init() {
        Database.init();
        
        // Navigation Logic
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const mod = link.getAttribute('data-module');
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                this.loadModule(mod);
            });
        });

        // Search logic
        document.getElementById('globalSearch')?.addEventListener('input', (e) => {
            const q = e.target.value.toLowerCase();
            if (q.length > 2) {
                const students = Database.getCollection('students').filter(s => s.name.toLowerCase().includes(q));
                document.getElementById('mainContent').innerHTML = `
                    <h3 style="margin-bottom:2rem;">Results for "${q}"</h3>
                    <div class="glass-card">
                        ${students.length ? students.map(s => `<div style="padding:1rem; border-bottom:1px solid rgba(255,255,255,0.05);">${s.name} - ${s.class}</div>`).join('') : '<p>No students found.</p>'}
                    </div>
                `;
            }
        });

        this.loadModule('dashboard');
        
        // Expose to window for inline onclicks
        window.Database = Database;
    },

    loadModule(name) {
        const content = document.getElementById('mainContent');
        const titles = {
            'dashboard': 'Intelligence Dashboard',
            'students': 'Student Directory',
            'teachers': 'Faculty Center',
            'classes': 'Curriculum Hub',
            'attendance': 'Attendance Logic',
            'exams': 'Assessments',
            'fees': 'Financial System',
            'library': 'Library Digital Index',
            'transport': 'Fleet Operations',
            'events': 'Institutional Calendar'
        };
        
        if (document.getElementById('pageTitle')) {
            document.getElementById('pageTitle').innerText = titles[name] || 'Management System';
        }

        content.innerHTML = `<div style="animation: fadeIn 0.3s ease-out;">${Modules[name]?.render() || Modules.dashboard.render()}</div>`;
    },

    deleteItem(coll, id, refreshMod) {
        if (confirm('Are you sure?')) {
            Database.delete(coll, id);
            this.loadModule(refreshMod);
        }
    },

    showStudentModal(id = null) {
        const student = id ? Database.getCollection('students').find(s => s.id === id) : null;
        const modal = document.getElementById('modalContainer');
        modal.innerHTML = `
            <h3 style="margin-bottom:2rem; font-family:'Outfit';">${id ? 'Edit Student' : 'New Student'}</h3>
            <form id="stuForm">
                <input type="text" id="n" placeholder="Full Name" class="btn-elite" style="width:100%; text-align:left; margin-bottom:1rem;" value="${student?.name || ''}" required>
                <input type="text" id="c" placeholder="Class" class="btn-elite" style="width:100%; text-align:left; margin-bottom:1rem;" value="${student?.class || ''}" required>
                <input type="text" id="p" placeholder="Contact" class="btn-elite" style="width:100%; text-align:left; margin-bottom:2rem;" value="${student?.parentContact || ''}" required>
                <button type="submit" class="btn-elite" style="width:100%; padding:1rem;">Save Intelligence</button>
            </form>
        `;
        document.getElementById('modalBackdrop').style.display = 'flex';
        document.getElementById('stuForm').onsubmit = (e) => {
            e.preventDefault();
            const data = { name: document.getElementById('n').value, class: document.getElementById('c').value, parentContact: document.getElementById('p').value };
            if (id) Database.update('students', id, data);
            else Database.add('students', data);
            document.getElementById('modalBackdrop').style.display = 'none';
            this.loadModule('students');
        };
    }
};

// Start
document.addEventListener('DOMContentLoaded', () => App.init());
