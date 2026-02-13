// Admin Dashboard Logic - Static Version for GitHub Pages
let allSubmissions = [];
let filteredSubmissions = [];

// Load Submissions from LocalStorage
function loadSubmissions() {
    try {
        const localData = localStorage.getItem('quizSubmissions');
        allSubmissions = localData ? JSON.parse(localData) : [];
        
        // Sort by score descending
        allSubmissions.sort((a, b) => b.totalScore - a.totalScore);
        
        // Add rank
        allSubmissions.forEach((sub, index) => {
            sub.rank = index + 1;
        });
        
        filteredSubmissions = [...allSubmissions];
        
        updateStats();
        updateLeaderboard();
        updateSubmissionsTable();
    } catch (error) {
        console.error('Error loading submissions:', error);
        allSubmissions = [];
        filteredSubmissions = [];
        updateStats();
        updateLeaderboard();
        updateSubmissionsTable();
    }
}

// Update Statistics
function updateStats() {
    document.getElementById('totalParticipants').textContent = allSubmissions.length;
    
    if (allSubmissions.length > 0) {
        const avgScore = Math.round(
            allSubmissions.reduce((sum, sub) => sum + sub.totalScore, 0) / allSubmissions.length
        );
        document.getElementById('avgScore').textContent = avgScore;
        
        // Most common queen type
        const typeCounts = {};
        allSubmissions.forEach(sub => {
            typeCounts[sub.queenType] = (typeCounts[sub.queenType] || 0) + 1;
        });
        const topType = Object.entries(typeCounts).sort((a, b) => b[1] - a[1])[0];
        document.getElementById('topQueenType').textContent = topType ? topType[0] : '-';
        
        // Today's submissions
        const today = new Date().toDateString();
        const todayCount = allSubmissions.filter(sub => {
            const subDate = new Date(sub.timestamp).toDateString();
            return subDate === today;
        }).length;
        document.getElementById('todaySubmissions').textContent = todayCount;
    } else {
        document.getElementById('avgScore').textContent = '0';
        document.getElementById('topQueenType').textContent = '-';
        document.getElementById('todaySubmissions').textContent = '0';
    }
}

// Update Leaderboard
function updateLeaderboard() {
    const leaderboard = document.getElementById('leaderboard');
    const top10 = filteredSubmissions.slice(0, 10);
    
    if (top10.length === 0) {
        leaderboard.innerHTML = '<p style="text-align: center; padding: 40px; color: #718096;">No submissions yet.</p>';
        return;
    }
    
    leaderboard.innerHTML = top10.map((sub, index) => {
        const medalIcon = index === 0 ? '<i class="fas fa-medal" style="color: #d4af37;"></i>' : 
                          index === 1 ? '<i class="fas fa-medal" style="color: #c0c0c0;"></i>' : 
                          index === 2 ? '<i class="fas fa-medal" style="color: #cd7f32;"></i>' : '';
        return `
            <div class="leaderboard-item">
                <div class="leaderboard-rank">${sub.rank}</div>
                <div class="leaderboard-medal">${medalIcon}</div>
                <div class="leaderboard-info">
                    <div class="leaderboard-name">${sub.name}</div>
                    <div class="leaderboard-details">${sub.department} • Level ${sub.level} • ${sub.queenType}</div>
                </div>
                <div class="leaderboard-score">${sub.totalScore}</div>
            </div>
        `;
    }).join('');
}

// Update Submissions Table
function updateSubmissionsTable() {
    const tbody = document.getElementById('submissionsBody');
    
    if (filteredSubmissions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 40px; color: #718096;">No submissions found.</td></tr>';
        return;
    }
    
    tbody.innerHTML = filteredSubmissions.map(sub => {
        const date = new Date(sub.timestamp);
        const formattedDate = date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        const badgeClass = getBadgeClass(sub.queenType);
        
        return `
            <tr>
                <td><strong>${sub.rank}</strong></td>
                <td><strong>${sub.name}</strong></td>
                <td>${sub.entryNumber || 'N/A'}</td>
                <td>${sub.department}</td>
                <td>${sub.level}</td>
                <td><strong>${sub.totalScore}</strong></td>
                <td><span class="queen-type-badge ${badgeClass}">${sub.queenType}</span></td>
                <td>${formattedDate}</td>
            </tr>
        `;
    }).join('');
}

// Get Badge Class
function getBadgeClass(queenType) {
    if (queenType.includes('Focused')) return 'badge-focused';
    if (queenType.includes('Leader')) return 'badge-leader';
    if (queenType.includes('Strategic')) return 'badge-strategic';
    if (queenType.includes('Guardian')) return 'badge-guardian';
    if (queenType.includes('Builder')) return 'badge-builder';
    return '';
}

// Filter Submissions
function filterSubmissions() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    filteredSubmissions = allSubmissions.filter(sub => {
        return sub.name.toLowerCase().includes(searchTerm) ||
               sub.department.toLowerCase().includes(searchTerm) ||
               sub.queenType.toLowerCase().includes(searchTerm);
    });
    
    updateLeaderboard();
    updateSubmissionsTable();
}

// Filter by Type
function filterByType(type) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    if (type === 'all') {
        filteredSubmissions = [...allSubmissions];
    } else {
        filteredSubmissions = allSubmissions.filter(sub => sub.queenType === type);
    }
    
    updateLeaderboard();
    updateSubmissionsTable();
}

// Export to CSV
function exportToCSV() {
    const headers = ['Rank', 'Name', 'Entry Number', 'Department', 'Level', 'Score', 'Identity Type', 'Timestamp'];
    const rows = filteredSubmissions.map(sub => [
        sub.rank,
        sub.name,
        sub.entryNumber || 'N/A',
        sub.department,
        sub.level,
        sub.totalScore,
        sub.queenType,
        new Date(sub.timestamp).toLocaleString()
    ]);
    
    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `identity-matrix-submissions-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    loadSubmissions();
    
    // Auto-refresh every 30 seconds
    setInterval(loadSubmissions, 30000);
});
