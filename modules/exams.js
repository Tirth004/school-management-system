/**
 * Assessment & Exam Module - Functional Elite Edition
 */
import { Database } from '../data/database.js';

export const ExamsModule = {
    render() {
        const exams = Database.getCollection('exams');
        return `
            <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:2rem;">
                <div>
                    <h3 style="font-family:'Outfit'; font-size:1.5rem; margin-bottom:0.25rem;">Academic Assessments</h3>
                    <p style="color:var(--text-dim); font-size:0.875rem;">Coordinate examination schedules and result processing</p>
                </div>
                <button class="btn-elite" id="addExamBtn">
                    <span style="font-size:1.2rem; margin-right:0.5rem;">+</span> Schedule Assessment
                </button>
            </div>

            <div class="glass-card" style="padding:0;">
                <div style="padding:1.5rem 2rem; border-bottom:1px solid var(--glass-border);">
                    <h4 style="font-size:1rem; opacity:0.8;">Active Schedules (${exams.length})</h4>
                </div>
                <div style="padding:1rem 2rem 2rem;">
                    <table class="elite-table">
                        <thead>
                            <tr>
                                <th>SUBJECT</th>
                                <th>DATE</th>
                                <th>COHORT</th>
                                <th>TOTAL MARKS</th>
                                <th>STATUS</th>
                                <th style="text-align:right;">OPERATIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this.renderRows(exams)}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    renderRows(exams) {
        if (exams.length === 0) return '<tr><td colspan="6" style="text-align: center; padding: 4rem; color: var(--text-dim);">No assessments found in the system.</td></tr>';
        
        return exams.map(e => `
            <tr>
                <td style="font-weight:700;">${e.subject}</td>
                <td>${e.date}</td>
                <td><span style="opacity:0.6;">${e.class}</span></td>
                <td>${e.maxMarks} Points</td>
                <td>
                    <span style="background:rgba(245, 158, 11, 0.1); color:#f59e0b; padding:0.4rem 0.75rem; border-radius:8px; font-size:0.75rem; font-weight:700;">
                        ${e.status || 'SCHEDULED'}
                    </span>
                </td>
                <td style="text-align:right;">
                    <button class="btn-elite result-btn" data-id="${e.id}" style="padding:0.4rem 0.8rem; box-shadow:none; background:rgba(255,255,255,0.05);">Input Results</button>
                </td>
            </tr>
        `).join('');
    }
};
