
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const u = document.getElementById('usr').value;
            const p = document.getElementById('pwd').value;
            const btn = document.getElementById('loginBtn');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = '<span class="loading-spinner"></span> Authenticating...';
            btn.style.opacity = '0.8';
            
            setTimeout(() => {
                if (u === 'admin' && p === 'admin') {
                    localStorage.setItem('EDUADMIN_SESSION', JSON.stringify({ user: 'admin', role: 'root' }));
                    window.location.href = 'dashboard.html';
                } else {
                    alert('Access Denied. Please use admin / admin credentials.');
                    btn.innerHTML = originalText;
                    btn.style.opacity = '1';
                }
            }, 1200);
        });
    }
});
