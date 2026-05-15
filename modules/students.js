/**
 * Student Management Module - Elite Edition
 */
import { Database } from '../data/database.js';

export const StudentsModule = {
    render() {
        const students = Database.getCollection('students');
        return `
            <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:2rem;">
                <div>
                    <h3 style="font-family:'Outfit'; font-size:1.5rem; margin-bottom:0.25rem;">Unified Student Record</h3>
                    <p style="color:var(--text-dim); font-size:0.875rem;">Manage academic profiles and enrollment data</p>
                </div>
                <button class="btn-elite" id="addStudentBtn">
                    <span style="font-size:1.2rem; margin-right:0.5rem;">+</span> New Enrollment
                </button>
            </div>

            <div class="glass-card" style="padding:0;">
                <div style="padding:1.5rem 2rem; border-bottom:1px solid var(--glass-border); display:flex; justify-content:space-between; align-items:center;">
                    <h4 style="font-size:1rem; opacity:0.8;">Directory (${students.length} Records)</h4>
                    <div style="display:flex; gap:0.5rem;">
                        <button class="btn-elite" style="padding:0.4rem 0.8rem; background:rgba(255,255,255,0.05); box-shadow:none; font-size:0.75rem;">Export CSV</button>
                        <button class="btn-elite" style="padding:0.4rem 0.8rem; background:rgba(255,255,255,0.05); box-shadow:none; font-size:0.75rem;">Print List</button>
                    </div>
                </div>
                <div style="padding:1rem 2rem 2rem;">
                    <table class="elite-table">
                        <thead>
                            <tr>
                                <th>REFERENCE</th>
                                <th>STUDENT NAME</th>
                                <th>ACADEMIC CLASS</th>
                                <th>AGE</th>
                                <th>GUARDIAN CONTACT</th>
                                <th style="text-align:right;">OPERATIONS</th>
                            </tr>
                        </thead>
                        <tbody id="studentTableBody">
                            ${this.renderRows(students)}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    renderRows(students) {
        if (students.length === 0) return '<tr><td colspan="6" style="text-align: center; padding: 4rem; color: var(--text-dim);">No active student records found in the database.</td></tr>';
        
        return students.map(student => `
            <tr>
                <td style="font-family:'Outfit'; font-weight:700; color:var(--primary);">#${student.id.slice(-5).toUpperCase()}</td>
                <td style="font-weight:600;">${student.name}</td>
                <td>
                    <span style="background:rgba(99, 102, 241, 0.1); color:var(--primary); padding:0.4rem 0.75rem; border-radius:8px; font-size:0.75rem; font-weight:700;">
                        ${student.class.toUpperCase()}
                    </span>
                </td>
                <td>${student.age} Years</td>
                <td style="color:var(--text-dim); font-family:monospace;">${student.parentContact}</td>
                <td style="text-align:right;">
                    <button class="btn-elite edit-student" data-id="${student.id}" style="padding:0.4rem 0.8rem; box-shadow:none; background:rgba(255,255,255,0.05); margin-right:0.5rem;">Edit</button>
                    <button class="btn-elite delete-student" data-id="${student.id}" style="padding:0.4rem 0.8rem; box-shadow:none; background:rgba(239,68,68,0.1); color:#ef4444;">Retire</button>
                </td>
            </tr>
        `).join('');
    }
};
