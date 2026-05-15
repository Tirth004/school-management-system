
document.addEventListener('DOMContentLoaded', () => {
    if(!document.getElementById('stat-students')) return;
    
    document.getElementById('stat-students').innerText = EduAdmin.collection('students').length;
    document.getElementById('stat-teachers').innerText = EduAdmin.collection('teachers').length;
    document.getElementById('stat-classes').innerText = EduAdmin.collection('classes').length;
    
    const fees = EduAdmin.collection('fees');
    const rev = fees.reduce((acc, curr) => acc + Number(curr.amount), 0);
    document.getElementById('stat-revenue').innerText = '$' + rev.toLocaleString();
    
    // Initialize Real Chart.js
    const ctx = document.getElementById('mainChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
                datasets: [{
                    label: 'Academic Trajectory (%)',
                    data: [72, 75, 78, 74, 82, 85, 91],
                    borderColor: '#4F46E5',
                    backgroundColor: 'rgba(79, 70, 229, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { 
                    y: { beginAtZero: false, min: 60, max: 100 } 
                }
            }
        });
    }

    // Bind CSV Export Function
    window.exportDashboardCSV = () => {
        const students = EduAdmin.collection('students');
        let csvContent = "data:text/csv;charset=utf-8,ID,Name,Class,Age\n";
        students.forEach(s => {
            csvContent += `${s.id},${s.name},${s.class},${s.age}\n`;
        });
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "eduadmin_students_export.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        EduAdmin.showToast('CSV Export Downloaded Successfully.');
    };
});

    // Advanced Notification Simulator Engine
    const simEvents = [
        'Payment of $500 received from STU012.',
        'Dr. Jones logged Attendance for 10A.',
        'System integrity scan complete: 100% Secure.',
        'Warning: Server load spike detected.',
        'New assignment published: Physics Mid-Term.',
        'Automated Database Backup Successful.'
    ];
    let tickCount = 0;
    setInterval(() => {
        tickCount++;
        // Trigger a random toast organically every 10 seconds to make the dashboard feel "Alive"
        if(tickCount % 5 === 0) { 
            const evt = simEvents[Math.floor(Math.random()*simEvents.length)];
            EduAdmin.showToast(evt);
        }
    }, 2000);
