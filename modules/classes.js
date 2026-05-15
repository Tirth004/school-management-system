/**
 * Class Management Module - Functional Elite Edition
 */
import { Database } from '../data/database.js';

export const ClassesModule = {
    render() {
        const classes = Database.getCollection('classes');
        const teachers = Database.getCollection('teachers');
        
        return `
            <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:2rem;">
                <div>
                    <h3 style="font-family:'Outfit'; font-size:1.5rem; margin-bottom:0.25rem;">Curriculum & Classrooms</h3>
                    <p style="color:var(--text-dim); font-size:0.875rem;">Define academic cohorts and faculty assignments</p>
                </div>
                <button class="btn-elite" id="addClassBtn">
                    <span style="font-size:1.2rem; margin-right:0.5rem;">+</span> Create Cohort
                </button>
            </div>

            <div class="glass-card" style="padding:0;">
                <div style="padding:1.5rem 2rem; border-bottom:1px solid var(--glass-border);">
                    <h4 style="font-size:1rem; opacity:0.8;">Active Educational Units (${classes.length})</h4>
                </div>
                <div style="padding:1rem 2rem 2rem;">
                    <table class="elite-table">
                        <thead>
                            <tr>
                                <th>UNIT NAME</th>
                                <th>FACULTY LEAD</th>
                                <th>ENROLLMENT</th>
                                <th>OPERATIONAL STATUS</th>
                                <th style="text-align:right;">OPERATIONS</th>
                            </tr>
                        </thead>
                        <tbody id="classTableBody">
                            ${this.renderRows(classes)}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    renderRows(classes) {
        if (classes.length === 0) return '<tr><td colspan="5" style="text-align: center; padding: 4rem; color: var(--text-dim);">No classes initialized in the current curriculum.</td></tr>';
        
        return classes.map(c => `
            <tr>
                <td style="font-weight:700; font-family:'Outfit';">${c.name}</td>
                <td>
                    <div style="display:flex; align-items:center; gap:0.5rem;">
                        <div style="width:24px; height:24px; border-radius:50%; background:var(--secondary); font-size:0.6rem; display:flex; align-items:center; justify-content:center; font-weight:bold;">${c.teacherName?.charAt(0) || '?'}</div>
                        <span>${c.teacherName || 'Not Assigned'}</span>
                    </div>
                </td>
                <td>
                    <div style="font-size:0.875rem;">${c.studentCount || 0} Students</div>
                    <div style="width:100px; height:4px; background:rgba(255,255,255,0.05); border-radius:2px; margin-top:0.4rem;">
                        <div style="width:${Math.min((c.studentCount || 0)*4, 100)}%; height:100%; background:var(--primary); border-radius:2px;"></div>
                    </div>
                </td>
                <td>
                    <span style="background:rgba(16, 185, 129, 0.1); color:#10b981; padding:0.4rem 0.75rem; border-radius:8px; font-size:0.75rem; font-weight:700;">
                        ${c.status || 'OPERATIONAL'}
                    </span>
                </td>
                <td style="text-align:right;">
                    <button class="btn-elite edit-class" data-id="${c.id}" style="padding:0.4rem 0.8rem; box-shadow:none; background:rgba(255,255,255,0.05); margin-right:0.5rem;">Configure</button>
                    <button class="btn-elite delete-class" data-id="${c.id}" style="padding:0.4rem 0.8rem; box-shadow:none; background:rgba(239,68,68,0.1); color:#ef4444;">Archive</button>
                </td>
            </tr>
        `).join('');
    }
};
