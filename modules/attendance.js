/**
 * Attendance Analytics Module - Functional Elite Edition
 */
import { Database } from '../data/database.js';

export const AttendanceModule = {
    render() {
        const classes = Database.getCollection('classes');
        const today = new Date().toISOString().split('T')[0];
        
        return `
            <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:2rem;">
                <div>
                    <h3 style="font-family:'Outfit'; font-size:1.5rem; margin-bottom:0.25rem;">Attendance Intelligence</h3>
                    <p style="color:var(--text-dim); font-size:0.875rem;">Monitor student engagement and tracking metrics</p>
                </div>
                <div style="display:flex; gap:1rem;">
                    <input type="date" value="${today}" id="attendanceDate" class="btn-elite" style="background:rgba(255,255,255,0.05); text-align:left; border:1px solid var(--glass-border); color:white; font-family:inherit;">
                    <select id="attendanceClassSelect" class="btn-elite" style="background:rgba(255,255,255,0.05); border:1px solid var(--glass-border); color:white;">
                        <option value="">Select Cohort</option>
                        ${classes.map(c => `<option value="${c.name}">${c.name}</option>`).join('')}
                    </select>
                </div>
            </div>

            <div class="glass-card" style="padding:0;">
                <div style="padding:1.5rem 2rem; border-bottom:1px solid var(--glass-border); display:flex; justify-content:space-between; align-items:center;">
                    <h4 style="font-size:1rem; opacity:0.8;">Enrollment Grid</h4>
                    <button class="btn-elite" id="saveAttendanceBtn" style="padding:0.5rem 1.5rem;">Commit Records</button>
                </div>
                <div style="padding:1rem 2rem 2rem;">
                    <table class="elite-table">
                        <thead>
                            <tr>
                                <th>STUDENT NAME</th>
                                <th>REFERENCE</th>
                                <th>STATUS</th>
                                <th>REMARKS</th>
                            </tr>
                        </thead>
                        <tbody id="attendanceTableBody">
                            <tr><td colspan="4" style="text-align: center; padding: 4rem; color: var(--text-dim);">Please define a cohort and date to initialize tracking.</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    renderStudents(className) {
        const students = Database.getCollection('students').filter(s => s.class === className);
        if (students.length === 0) return '<tr><td colspan="4" style="text-align: center; padding: 4rem; color: var(--text-dim);">No students found for this cohort.</td></tr>';

        return students.map(s => `
            <tr>
                <td style="font-weight:600;">${s.name}</td>
                <td style="font-family:monospace; opacity:0.6;">#${s.id.slice(-5).toUpperCase()}</td>
                <td>
                    <div style="display:flex; gap:0.5rem;">
                        <input type="radio" name="att_${s.id}" value="Present" checked id="p_${s.id}" style="display:none;">
                        <label for="p_${s.id}" class="att-btn" data-status="Present">Present</label>
                        
                        <input type="radio" name="att_${s.id}" value="Absent" id="a_${s.id}" style="display:none;">
                        <label for="a_${s.id}" class="att-btn" data-status="Absent">Absent</label>
                    </div>
                </td>
                <td><input type="text" class="btn-elite" placeholder="Add note..." style="width:100%; font-size:0.75rem; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.05); padding:0.4rem 0.8rem; box-shadow:none; text-align:left;"></td>
            </tr>
        `).join('');
    }
};
