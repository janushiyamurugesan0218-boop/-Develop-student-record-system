// ========================================================
// THE STUDENT RECORD MANAGEMENT SYSTEM PLATFORM CONTROLLER
// ========================================================
const StudentSystem = {
    STORAGE_KEY: "academic_records_vault",
    vault: [],

    // 1. Core Platform Loader System Initialization Loop
    init() {
        // Hydrate the matrix arrays with cached data layers or launch placeholder values
        this.vault = JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || [
            { id: "STU-84920", name: "Gwen Stacy", major: "Biochemistry", gpa: 3.92 },
            { id: "STU-13049", name: "Harry Osborn", major: "Business Finance", gpa: 2.15 }
        ];

        this.syncSystemState();
    },

    // 2. Ingest New Student Record Object into Dataset Array
    registerStudent(name, major, gpa) {
        // Generate a random formalized numeric institutional ID signature
        const customId = "STU-" + Math.floor(10000 + Math.random() * 90000);
        
        const newStudentRecord = {
            id: customId,
            name: name.trim(),
            major: major,
            gpa: parseFloat(gpa) || 0.00
        };

        this.vault.push(newStudentRecord);
        this.syncSystemState();
    },

    // 3. Purge Selected Student Profile from Ledger File
    purgeRecord(id) {
        this.vault = this.vault.filter(student => student.id !== id);
        this.syncSystemState();
    },

    syncSystemState() {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.vault));
        this.calculateMetrics();
        this.renderLedgerUI();
    },

    // 4. System Academic Analytics Engine Calculations
    calculateMetrics() {
        const totalPupils = this.vault.length;
        const honorRollStudents = this.vault.filter(student => student.gpa >= 3.50).length;
        
        // Sum GPA score arrays to find class composite performance average
        const aggregateGpaSum = this.vault.reduce((sum, student) => sum + student.gpa, 0);
        const finalClassAverage = totalPupils > 0 ? (aggregateGpaSum / totalPupils) : 0.00;

        // Push calculations down to summary viewport counter layout nodes
        document.getElementById('totalStudentsCount').textContent = totalPupils;
        document.getElementById('averageGpaCount').textContent = finalClassAverage.toFixed(2);
        document.getElementById('honorRollCount').textContent = honorRollStudents;
    },

    // 5. Dynamic HTML Table View Node Reflow Painting
    renderLedgerUI() {
        const tbody = document.getElementById('tableBody');
        tbody.innerHTML = ""; // Flush the drawing canvas grid block to reset layout nodes

        if (this.vault.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#64748b; padding: 20px;">No registered student records available inside active repository database.</td></tr>`;
            return;
        }

        this.vault.forEach(student => {
            const tr = document.createElement('tr');
            
            // Contextual academic evaluations map style classes to profile standing badges
            let statusBadgeHTML = "";
            if (student.gpa >= 3.50) {
                statusBadgeHTML = `<span class="badge bg-honor">Honor Roll</span>`;
            } else if (student.gpa < 2.00) {
                statusBadgeHTML = `<span class="badge bg-review">Academic Review</span>`;
            } else {
                statusBadgeHTML = `<span class="badge bg-regular">Good Standing</span>`;
            }

            tr.innerHTML = `
                <td>
                    <strong>${student.name}</strong>
                    <div style="font-size: 11px; color: #64748b; font-family: monospace; margin-top: 2px;">${student.id}</div>
                </td>
                <td>${student.major}</td>
                <td style="font-family: monospace; font-weight: 600;">${student.gpa.toFixed(2)}</td>
                <td>${statusBadgeHTML}</td>
                <td><button class="btn-delete purge-btn" data-id="${student.id}">Delete Profile</button></td>
            `;

            tbody.appendChild(tr);
        });
    }
};

// ========================================================
// CONTROLLER EVENT HANDLING DISPATCH INTERFACES
// ========================================================

// Handle Record Submission Input Form Processing
document.getElementById('recordForm').addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('studentName');
    const major = document.getElementById('studentMajor');
    const gpa = document.getElementById('studentGpa');

    // Route inputs straight into system abstract data handlers
    StudentSystem.registerStudent(name.value, major.value, gpa.value);

    // Reset entry widgets back to default baseline choices
    name.value = "";
    major.selectedIndex = 0;
    gpa.value = "";
});

// Event Delegation capture block processes dynamic row button pointer actions
document.getElementById('tableBody').addEventListener('click', (event) => {
    const target = event.target;
    const selectedId = target.getAttribute('data-id');

    if (!selectedId) return;

    if (target.classList.contains('purge-btn')) {
        if (confirm(`Are you sure you want to permanently delete record account file allocation ${selectedId}?`)) {
            StudentSystem.purgeRecord(selectedId);
        }
    }
});

// Fire up core platform runtime structures once layout compilation finishes safely
document.addEventListener('DOMContentLoaded', () => {
    StudentSystem.init();
});