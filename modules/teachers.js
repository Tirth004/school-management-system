/**
 * Teacher Management Module - Functional Elite Edition
 */
import { Database } from '../data/database.js';

export const TeachersModule = {
    render() {
        const teachers = Database.getCollection('teachers');
        return `
            <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:2rem;">
                <div>
                    <h3 style="font-family:'Outfit'; font-size:1.5rem; margin-bottom:0.25rem;">Faculty Management</h3>
                    <p style="color:var(--text-dim); font-size:0.875rem;">Oversee academic staff and subject assignments</p>
                </div>
                <button class="btn-elite" id="addTeacherBtn">
                    <span style="font-size:1.2rem; margin-right:0.5rem;">+</span> Hire Faculty
                </button>
            </div>

            <div class="glass-card" style="padding:0;">
                <div style="padding:1.5rem 2rem; border-bottom:1px solid var(--glass-border);">
                    <h4 style="font-size:1rem; opacity:0.8;">Staff Directory (${teachers.length} Members)</h4>
                </div>
                <div style="padding:1rem 2rem 2rem;">
                    <table class="elite-table">
                        <thead>
                            <tr>
                                <th>STAFF ID</th>
                                <th>NAME</th>
                                <th>SPECIALIZATION</th>
                                <th>PHONE</th>
                                <th>EMAIL</th>
                                <th style="text-align:right;">OPERATIONS</th>
                            </tr>
                        </thead>
                        <tbody id="teacherTableBody">
                            ${this.renderRows(teachers)}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    renderRows(teachers) {
        if (teachers.length === 0) return '<tr><td colspan="6" style="text-align: center; padding: 4rem; color: var(--text-dim);">No faculty records found.</td></tr>';
        
        return teachers.map(t => `
            <tr>
                <td style="font-family:'Outfit'; font-weight:700; color:var(--primary);">#TEA-${t.id.slice(-4).toUpperCase()}</td>
                <td style="font-weight:600;">${t.name}</td>
                <td><span style="background:rgba(168, 85, 247, 0.1); color:var(--secondary); padding:0.4rem 0.75rem; border-radius:8px; font-size:0.75rem; font-weight:700;">${t.subject.toUpperCase()}</span></td>
                <td style="color:var(--text-dim); font-family:monospace;">${t.phone}</td>
                <td style="color:var(--text-dim);">${t.email}</td>
                <td style="text-align:right;">
                    <button class="btn-elite edit-teacher" data-id="${t.id}" style="padding:0.4rem 0.8rem; box-shadow:none; background:rgba(255,255,255,0.05); margin-right:0.5rem;">Profile</button>
                    <button class="btn-elite delete-teacher" data-id="${t.id}" style="padding:0.4rem 0.8rem; box-shadow:none; background:rgba(239,68,68,0.1); color:#ef4444;">Terminate</button>
                </td>
            </tr>
        `).join('');
    }
};
