
class EduAdmin {
    static init() {
        this.DB_KEY = 'EDUADMIN_DB';
        this.initTheme();
        this.initSidebar();
        
        // Ensure Database exists
        
        if (!localStorage.getItem(this.DB_KEY)) {
            localStorage.setItem(this.DB_KEY, JSON.stringify({
        students: [{"id":"STU001","name":"Joshua Robinson","class":"12A","age":16,"phone":"+1 555-1001","address":"760 Ramirez St, Cityville"},{"id":"STU002","name":"Jennifer Flores","class":"10C","age":14,"phone":"+1 555-1002","address":"836 Walker St, Cityville"},{"id":"STU003","name":"Andrew Lewis","class":"10C","age":15,"phone":"+1 555-1003","address":"4626 Nelson St, Cityville"},{"id":"STU004","name":"William Johnson","class":"11B","age":14,"phone":"+1 555-1004","address":"5646 Scott St, Cityville"},{"id":"STU005","name":"James White","class":"12C","age":16,"phone":"+1 555-1005","address":"5298 Robinson St, Cityville"},{"id":"STU006","name":"Christopher Thomas","class":"12A","age":14,"phone":"+1 555-1006","address":"2781 Baker St, Cityville"},{"id":"STU007","name":"Nancy Adams","class":"10A","age":14,"phone":"+1 555-1007","address":"6051 Wright St, Cityville"},{"id":"STU008","name":"Brian Lopez","class":"10A","age":17,"phone":"+1 555-1008","address":"2357 Wright St, Cityville"},{"id":"STU009","name":"David Lee","class":"10B","age":15,"phone":"+1 555-1009","address":"8013 Sanchez St, Cityville"},{"id":"STU010","name":"Steven Taylor","class":"12B","age":16,"phone":"+1 555-1010","address":"2254 Ramirez St, Cityville"},{"id":"STU011","name":"Melissa Jackson","class":"12C","age":16,"phone":"+1 555-1011","address":"6730 Williams St, Cityville"},{"id":"STU012","name":"Carol Baker","class":"11A","age":15,"phone":"+1 555-1012","address":"597 Mitchell St, Cityville"},{"id":"STU013","name":"Carol Adams","class":"10C","age":15,"phone":"+1 555-1013","address":"4568 Flores St, Cityville"},{"id":"STU014","name":"Christopher Thompson","class":"12A","age":17,"phone":"+1 555-1014","address":"1283 Ramirez St, Cityville"},{"id":"STU015","name":"Kimberly King","class":"10B","age":17,"phone":"+1 555-1015","address":"6799 Garcia St, Cityville"},{"id":"STU016","name":"Matthew Torres","class":"11A","age":15,"phone":"+1 555-1016","address":"5980 Hill St, Cityville"},{"id":"STU017","name":"Linda Lewis","class":"10C","age":14,"phone":"+1 555-1017","address":"6331 Flores St, Cityville"},{"id":"STU018","name":"Joseph Hill","class":"12B","age":17,"phone":"+1 555-1018","address":"6740 Johnson St, Cityville"},{"id":"STU019","name":"Kenneth Thomas","class":"10B","age":14,"phone":"+1 555-1019","address":"7313 Carter St, Cityville"},{"id":"STU020","name":"Dorothy Baker","class":"10B","age":16,"phone":"+1 555-1020","address":"5259 Walker St, Cityville"},{"id":"STU021","name":"Linda White","class":"11A","age":17,"phone":"+1 555-1021","address":"559 Lopez St, Cityville"},{"id":"STU022","name":"Edward Thompson","class":"12C","age":17,"phone":"+1 555-1022","address":"5250 Nguyen St, Cityville"},{"id":"STU023","name":"Anthony Rivera","class":"10C","age":14,"phone":"+1 555-1023","address":"6342 Thompson St, Cityville"},{"id":"STU024","name":"Charles Baker","class":"10A","age":14,"phone":"+1 555-1024","address":"7773 Roberts St, Cityville"},{"id":"STU025","name":"Dorothy Jones","class":"10C","age":16,"phone":"+1 555-1025","address":"7031 Jackson St, Cityville"},{"id":"STU026","name":"Michelle Allen","class":"11A","age":15,"phone":"+1 555-1026","address":"3202 Adams St, Cityville"},{"id":"STU027","name":"Betty Lee","class":"12A","age":16,"phone":"+1 555-1027","address":"1169 Lee St, Cityville"},{"id":"STU028","name":"Daniel Hill","class":"11A","age":16,"phone":"+1 555-1028","address":"8039 Perez St, Cityville"},{"id":"STU029","name":"Margaret Wilson","class":"10C","age":14,"phone":"+1 555-1029","address":"6282 Clark St, Cityville"},{"id":"STU030","name":"Mary Perez","class":"11B","age":17,"phone":"+1 555-1030","address":"6179 Wilson St, Cityville"},{"id":"STU031","name":"Edward Brown","class":"12C","age":15,"phone":"+1 555-1031","address":"8818 Scott St, Cityville"},{"id":"STU032","name":"Emily Smith","class":"10C","age":14,"phone":"+1 555-1032","address":"4870 Harris St, Cityville"},{"id":"STU033","name":"Brian Smith","class":"11A","age":16,"phone":"+1 555-1033","address":"5296 Jones St, Cityville"},{"id":"STU034","name":"Jennifer Smith","class":"11A","age":17,"phone":"+1 555-1034","address":"2075 Anderson St, Cityville"},{"id":"STU035","name":"Christopher Harris","class":"11B","age":16,"phone":"+1 555-1035","address":"4491 Scott St, Cityville"},{"id":"STU036","name":"Melissa Garcia","class":"12C","age":17,"phone":"+1 555-1036","address":"8935 Martin St, Cityville"},{"id":"STU037","name":"Christopher Adams","class":"10C","age":17,"phone":"+1 555-1037","address":"7222 Lewis St, Cityville"},{"id":"STU038","name":"Linda Wilson","class":"11B","age":15,"phone":"+1 555-1038","address":"3075 Sanchez St, Cityville"},{"id":"STU039","name":"Matthew Jones","class":"10C","age":16,"phone":"+1 555-1039","address":"8838 Sanchez St, Cityville"},{"id":"STU040","name":"James Green","class":"12C","age":15,"phone":"+1 555-1040","address":"5338 Gonzalez St, Cityville"},{"id":"STU041","name":"Patricia Jones","class":"12C","age":15,"phone":"+1 555-1041","address":"1876 Hill St, Cityville"},{"id":"STU042","name":"Lisa Smith","class":"12C","age":16,"phone":"+1 555-1042","address":"5129 Jackson St, Cityville"},{"id":"STU043","name":"Edward Taylor","class":"11B","age":16,"phone":"+1 555-1043","address":"2553 Brown St, Cityville"},{"id":"STU044","name":"John Wright","class":"11A","age":14,"phone":"+1 555-1044","address":"5321 Young St, Cityville"},{"id":"STU045","name":"Christopher Adams","class":"12C","age":14,"phone":"+1 555-1045","address":"6441 White St, Cityville"},{"id":"STU046","name":"Charles Lee","class":"10B","age":16,"phone":"+1 555-1046","address":"369 Ramirez St, Cityville"},{"id":"STU047","name":"William Gonzalez","class":"10B","age":14,"phone":"+1 555-1047","address":"3336 Martinez St, Cityville"},{"id":"STU048","name":"Charles Lee","class":"12B","age":17,"phone":"+1 555-1048","address":"1688 Martin St, Cityville"},{"id":"STU049","name":"Daniel Campbell","class":"11A","age":15,"phone":"+1 555-1049","address":"323 Taylor St, Cityville"},{"id":"STU050","name":"Anthony Harris","class":"11B","age":15,"phone":"+1 555-1050","address":"5659 Lee St, Cityville"},{"id":"STU051","name":"Amanda Scott","class":"10A","age":17,"phone":"+1 555-1051","address":"4797 Sanchez St, Cityville"},{"id":"STU052","name":"Jessica Rodriguez","class":"11B","age":15,"phone":"+1 555-1052","address":"3082 Harris St, Cityville"},{"id":"STU053","name":"George Jackson","class":"10B","age":17,"phone":"+1 555-1053","address":"3494 Mitchell St, Cityville"},{"id":"STU054","name":"Carol Gonzalez","class":"10B","age":15,"phone":"+1 555-1054","address":"6817 Miller St, Cityville"},{"id":"STU055","name":"Robert Roberts","class":"12A","age":17,"phone":"+1 555-1055","address":"6828 Wilson St, Cityville"},{"id":"STU056","name":"William Thompson","class":"12B","age":14,"phone":"+1 555-1056","address":"2929 Lee St, Cityville"},{"id":"STU057","name":"Anthony Young","class":"12C","age":15,"phone":"+1 555-1057","address":"1202 Williams St, Cityville"},{"id":"STU058","name":"Dorothy Campbell","class":"11A","age":15,"phone":"+1 555-1058","address":"3091 Lee St, Cityville"},{"id":"STU059","name":"Dorothy Robinson","class":"11B","age":15,"phone":"+1 555-1059","address":"5532 Green St, Cityville"},{"id":"STU060","name":"Richard Martinez","class":"10B","age":17,"phone":"+1 555-1060","address":"2150 Lee St, Cityville"},{"id":"STU061","name":"Melissa Jackson","class":"12C","age":16,"phone":"+1 555-1061","address":"559 Nelson St, Cityville"},{"id":"STU062","name":"Jessica Garcia","class":"10C","age":15,"phone":"+1 555-1062","address":"5684 Hill St, Cityville"},{"id":"STU063","name":"Matthew Campbell","class":"10C","age":17,"phone":"+1 555-1063","address":"1632 Hall St, Cityville"},{"id":"STU064","name":"Christopher Harris","class":"10C","age":17,"phone":"+1 555-1064","address":"6097 Taylor St, Cityville"},{"id":"STU065","name":"Christopher Johnson","class":"11A","age":17,"phone":"+1 555-1065","address":"1987 Mitchell St, Cityville"},{"id":"STU066","name":"David Mitchell","class":"10A","age":17,"phone":"+1 555-1066","address":"5473 Miller St, Cityville"},{"id":"STU067","name":"Donald Baker","class":"11B","age":17,"phone":"+1 555-1067","address":"7855 Hill St, Cityville"},{"id":"STU068","name":"Robert Jones","class":"12A","age":17,"phone":"+1 555-1068","address":"7386 Scott St, Cityville"},{"id":"STU069","name":"George Robinson","class":"10C","age":15,"phone":"+1 555-1069","address":"112 Jones St, Cityville"},{"id":"STU070","name":"Charles Nguyen","class":"12A","age":16,"phone":"+1 555-1070","address":"8559 Allen St, Cityville"},{"id":"STU071","name":"Jessica Clark","class":"12A","age":15,"phone":"+1 555-1071","address":"3409 King St, Cityville"},{"id":"STU072","name":"Dorothy Harris","class":"12C","age":16,"phone":"+1 555-1072","address":"4218 Brown St, Cityville"},{"id":"STU073","name":"Patricia Green","class":"12C","age":16,"phone":"+1 555-1073","address":"8815 Flores St, Cityville"},{"id":"STU074","name":"Barbara Young","class":"11B","age":16,"phone":"+1 555-1074","address":"5024 Garcia St, Cityville"},{"id":"STU075","name":"Nancy Thompson","class":"11A","age":14,"phone":"+1 555-1075","address":"2431 Nguyen St, Cityville"},{"id":"STU076","name":"Elizabeth Hernandez","class":"10A","age":16,"phone":"+1 555-1076","address":"2923 Thompson St, Cityville"},{"id":"STU077","name":"Kevin Jones","class":"12A","age":14,"phone":"+1 555-1077","address":"7257 Anderson St, Cityville"},{"id":"STU078","name":"Deborah Baker","class":"11A","age":15,"phone":"+1 555-1078","address":"6570 Baker St, Cityville"},{"id":"STU079","name":"Mary Mitchell","class":"10B","age":14,"phone":"+1 555-1079","address":"8263 Smith St, Cityville"},{"id":"STU080","name":"Donald Lopez","class":"12C","age":17,"phone":"+1 555-1080","address":"5380 Lee St, Cityville"},{"id":"STU081","name":"Deborah Green","class":"12C","age":14,"phone":"+1 555-1081","address":"3567 Clark St, Cityville"},{"id":"STU082","name":"Margaret Gonzalez","class":"10C","age":14,"phone":"+1 555-1082","address":"362 Rodriguez St, Cityville"},{"id":"STU083","name":"Mary Taylor","class":"10C","age":14,"phone":"+1 555-1083","address":"8130 Thompson St, Cityville"},{"id":"STU084","name":"Donna Thomas","class":"10C","age":16,"phone":"+1 555-1084","address":"3364 Moore St, Cityville"},{"id":"STU085","name":"George Thomas","class":"10A","age":16,"phone":"+1 555-1085","address":"296 Carter St, Cityville"},{"id":"STU086","name":"Susan Mitchell","class":"11A","age":17,"phone":"+1 555-1086","address":"246 Lee St, Cityville"},{"id":"STU087","name":"George Robinson","class":"11B","age":17,"phone":"+1 555-1087","address":"5715 Martin St, Cityville"},{"id":"STU088","name":"Michael Brown","class":"12A","age":14,"phone":"+1 555-1088","address":"4026 Wright St, Cityville"},{"id":"STU089","name":"Sandra Lopez","class":"11B","age":15,"phone":"+1 555-1089","address":"822 Mitchell St, Cityville"},{"id":"STU090","name":"Robert Taylor","class":"10B","age":17,"phone":"+1 555-1090","address":"4144 Gonzalez St, Cityville"},{"id":"STU091","name":"Ashley Perez","class":"12B","age":15,"phone":"+1 555-1091","address":"3295 Roberts St, Cityville"},{"id":"STU092","name":"Andrew Harris","class":"11B","age":14,"phone":"+1 555-1092","address":"8378 Torres St, Cityville"},{"id":"STU093","name":"Karen Gonzalez","class":"12A","age":17,"phone":"+1 555-1093","address":"8176 Flores St, Cityville"},{"id":"STU094","name":"Donald Miller","class":"11B","age":15,"phone":"+1 555-1094","address":"7134 Lewis St, Cityville"},{"id":"STU095","name":"Deborah Anderson","class":"11A","age":14,"phone":"+1 555-1095","address":"6765 Clark St, Cityville"},{"id":"STU096","name":"Nancy Williams","class":"10B","age":14,"phone":"+1 555-1096","address":"3615 Rivera St, Cityville"},{"id":"STU097","name":"Sarah Lewis","class":"10A","age":17,"phone":"+1 555-1097","address":"1758 Rivera St, Cityville"},{"id":"STU098","name":"James Hill","class":"10B","age":16,"phone":"+1 555-1098","address":"1586 Taylor St, Cityville"},{"id":"STU099","name":"Melissa Hill","class":"11B","age":17,"phone":"+1 555-1099","address":"537 Flores St, Cityville"},{"id":"STU100","name":"Donna Moore","class":"11A","age":16,"phone":"+1 555-1100","address":"671 Jones St, Cityville"},{"id":"STU101","name":"Jessica Thomas","class":"12B","age":16,"phone":"+1 555-1101","address":"594 Baker St, Cityville"},{"id":"STU102","name":"Donald Williams","class":"10C","age":15,"phone":"+1 555-1102","address":"1997 Green St, Cityville"},{"id":"STU103","name":"Richard Gonzalez","class":"11B","age":16,"phone":"+1 555-1103","address":"3058 Torres St, Cityville"},{"id":"STU104","name":"Ashley Martinez","class":"11A","age":16,"phone":"+1 555-1104","address":"6437 Rodriguez St, Cityville"},{"id":"STU105","name":"Ashley Lopez","class":"12B","age":16,"phone":"+1 555-1105","address":"1692 Campbell St, Cityville"},{"id":"STU106","name":"Jessica Wright","class":"10C","age":15,"phone":"+1 555-1106","address":"767 White St, Cityville"},{"id":"STU107","name":"Elizabeth Carter","class":"10B","age":17,"phone":"+1 555-1107","address":"3171 King St, Cityville"},{"id":"STU108","name":"Michelle Carter","class":"12B","age":17,"phone":"+1 555-1108","address":"8077 Hall St, Cityville"},{"id":"STU109","name":"Brian Hill","class":"10A","age":16,"phone":"+1 555-1109","address":"4546 Hill St, Cityville"},{"id":"STU110","name":"Paul Walker","class":"10B","age":16,"phone":"+1 555-1110","address":"230 Anderson St, Cityville"},{"id":"STU111","name":"Kimberly Thompson","class":"10B","age":17,"phone":"+1 555-1111","address":"6159 Roberts St, Cityville"},{"id":"STU112","name":"Robert Roberts","class":"12B","age":16,"phone":"+1 555-1112","address":"8168 Wright St, Cityville"},{"id":"STU113","name":"Joseph Scott","class":"11B","age":14,"phone":"+1 555-1113","address":"8180 Clark St, Cityville"},{"id":"STU114","name":"William Martin","class":"10C","age":15,"phone":"+1 555-1114","address":"1155 Smith St, Cityville"},{"id":"STU115","name":"Kenneth Brown","class":"12B","age":16,"phone":"+1 555-1115","address":"3752 Young St, Cityville"},{"id":"STU116","name":"Joshua Lewis","class":"12B","age":14,"phone":"+1 555-1116","address":"1847 Rodriguez St, Cityville"},{"id":"STU117","name":"Joshua Young","class":"12C","age":16,"phone":"+1 555-1117","address":"1171 Scott St, Cityville"},{"id":"STU118","name":"Charles Jones","class":"10C","age":15,"phone":"+1 555-1118","address":"8921 Nguyen St, Cityville"},{"id":"STU119","name":"Kenneth Wright","class":"11B","age":15,"phone":"+1 555-1119","address":"8465 Clark St, Cityville"},{"id":"STU120","name":"Jennifer Torres","class":"11A","age":17,"phone":"+1 555-1120","address":"2121 Davis St, Cityville"},{"id":"STU121","name":"Jennifer Lee","class":"10B","age":17,"phone":"+1 555-1121","address":"3967 Williams St, Cityville"},{"id":"STU122","name":"Christopher Clark","class":"10A","age":15,"phone":"+1 555-1122","address":"8278 Campbell St, Cityville"},{"id":"STU123","name":"Melissa Anderson","class":"11A","age":14,"phone":"+1 555-1123","address":"7014 Baker St, Cityville"},{"id":"STU124","name":"Deborah Nelson","class":"10C","age":15,"phone":"+1 555-1124","address":"4312 Anderson St, Cityville"},{"id":"STU125","name":"Sarah White","class":"10A","age":16,"phone":"+1 555-1125","address":"4297 Nelson St, Cityville"}],
        teachers: [{"id":"TCH001","name":"Thomas Perez","subject":"Biology","email":"teacher1@eduadmin.saas","phone":"+1 555-0201"},{"id":"TCH002","name":"Deborah Perez","subject":"Computer Science","email":"teacher2@eduadmin.saas","phone":"+1 555-0202"},{"id":"TCH003","name":"Michelle Robinson","subject":"Biology","email":"teacher3@eduadmin.saas","phone":"+1 555-0203"},{"id":"TCH004","name":"Matthew Rivera","subject":"Chemistry","email":"teacher4@eduadmin.saas","phone":"+1 555-0204"},{"id":"TCH005","name":"Emily Lee","subject":"Art","email":"teacher5@eduadmin.saas","phone":"+1 555-0205"},{"id":"TCH006","name":"Lisa Johnson","subject":"Chemistry","email":"teacher6@eduadmin.saas","phone":"+1 555-0206"},{"id":"TCH007","name":"Daniel Mitchell","subject":"Physics","email":"teacher7@eduadmin.saas","phone":"+1 555-0207"},{"id":"TCH008","name":"Nancy Moore","subject":"Biology","email":"teacher8@eduadmin.saas","phone":"+1 555-0208"},{"id":"TCH009","name":"Kimberly King","subject":"Mathematics","email":"teacher9@eduadmin.saas","phone":"+1 555-0209"},{"id":"TCH010","name":"Donald Harris","subject":"Chemistry","email":"teacher10@eduadmin.saas","phone":"+1 555-0210"},{"id":"TCH011","name":"Brian Thomas","subject":"Chemistry","email":"teacher11@eduadmin.saas","phone":"+1 555-0211"},{"id":"TCH012","name":"Kimberly Jones","subject":"Art","email":"teacher12@eduadmin.saas","phone":"+1 555-0212"},{"id":"TCH013","name":"Jessica Lee","subject":"Physics","email":"teacher13@eduadmin.saas","phone":"+1 555-0213"},{"id":"TCH014","name":"Steven Smith","subject":"History","email":"teacher14@eduadmin.saas","phone":"+1 555-0214"},{"id":"TCH015","name":"Linda Walker","subject":"Art","email":"teacher15@eduadmin.saas","phone":"+1 555-0215"}],
        classes: [{"id":"CLS001","name":"10A","teacher":"Thomas Perez","students":30},{"id":"CLS002","name":"10B","teacher":"Deborah Perez","students":30},{"id":"CLS003","name":"10C","teacher":"Michelle Robinson","students":30},{"id":"CLS004","name":"11A","teacher":"Matthew Rivera","students":30},{"id":"CLS005","name":"11B","teacher":"Emily Lee","students":30},{"id":"CLS006","name":"12A","teacher":"Lisa Johnson","students":30},{"id":"CLS007","name":"12B","teacher":"Daniel Mitchell","students":30},{"id":"CLS008","name":"12C","teacher":"Nancy Moore","students":30}],
        attendance: [],
        exams: [{id: 'EX001', name: 'Mid-Term 2026', class: '10A', subject: 'Mathematics', date: '2026-05-15', status: 'Scheduled'}],
        fees: [
            {id: 'FEE001', receipt: 'INV-2045', student: 'Alice Smith', amount: 500, date: '2026-04-16', status: 'Paid'},
            {id: 'FEE002', receipt: 'INV-2046', student: 'Michael Thomas', amount: 500, date: '2026-04-16', status: 'Paid'}
        ],
        notifications: [
            {id:'N1', title:'System Upgrade', text:'Maintenance scheduled for Sunday.', type:'Primary', time:'2h ago'},
            {id:'N2', title:'Exam Deadline', text:'Configure exam module ASAP.', type:'Warning', time:'1d ago'}
        ]
    }));
        }
        
        // Auth guard

        const path = window.location.pathname;
        if (!path.includes('login.html') && !path.includes('index.html')) {
            if (!localStorage.getItem('EDUADMIN_SESSION')) {
                window.location.href = 'login.html';
            }
        }
        
        // Setup back to top if exists
        const main = document.querySelector('.main-content');
        if (main) {
            main.addEventListener('scroll', () => {
                const btn = document.getElementById('backToTop');
                if (btn) btn.style.display = main.scrollTop > 300 ? 'flex' : 'none';
            });
        }
    }

    static getDB() { return JSON.parse(localStorage.getItem(this.DB_KEY)); }
    static saveDB(data) { localStorage.setItem(this.DB_KEY, JSON.stringify(data)); }
    
    static collection(name) { return this.getDB()[name] || []; }
    static setCollection(name, data) { const db = this.getDB(); db[name] = data; this.saveDB(db); }

    static add(name, item) {
        const data = this.collection(name);
        item.id = name.substring(0,3).toUpperCase() + Math.floor(Math.random()*10000).toString().padStart(4,'0');
        data.push(item);
        this.setCollection(name, data);
        this.showToast('Record created successfully');
        return item;
    }

    static delete(name, id) {
        let data = this.collection(name);
        data = data.filter(i => i.id !== id);
        this.setCollection(name, data);
        this.showToast('Record permanently deleted');
    }

    static update(name, id, item) {
        const data = this.collection(name);
        const idx = data.findIndex(i => i.id === id);
        if (idx !== -1) {
            data[idx] = { ...data[idx], ...item };
            this.setCollection(name, data);
            this.showToast('Record updated successfully');
        }
    }

    static initTheme() {
        const isDark = localStorage.getItem('theme') === 'dark';
        if (isDark) document.documentElement.setAttribute('data-theme', 'dark');
        
        const toggler = document.getElementById('themeToggle');
        if (toggler) {
            toggler.addEventListener('click', () => {
                const current = document.documentElement.getAttribute('data-theme');
                if (current === 'dark') {
                    document.documentElement.removeAttribute('data-theme');
                    localStorage.setItem('theme', 'light');
                } else {
                    document.documentElement.setAttribute('data-theme', 'dark');
                    localStorage.setItem('theme', 'dark');
                }
            });
        }
    }

    static initSidebar() {
        const toggle = document.getElementById('sidebarToggle');
        const sidebar = document.querySelector('.sidebar');
        if (toggle && sidebar) {
            toggle.addEventListener('click', () => {
                sidebar.classList.toggle('collapsed');
                sidebar.classList.toggle('active');
            });
        }
    }

    static showToast(message) {
        let toast = document.getElementById('sysToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'sysToast';
            toast.className = 'toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3500);
    }
    
    static logout() {
        localStorage.removeItem('EDUADMIN_SESSION');
        window.location.href = 'login.html';
    }
    
    static scrollToTop() {
        document.querySelector('.main-content').scrollTo({ top: 0, behavior: 'smooth' });
    }
}

document.addEventListener('DOMContentLoaded', () => EduAdmin.init());
