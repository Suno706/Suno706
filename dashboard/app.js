/**
 * ATVED Analytics Dashboard Logic
 * Initializes charts and populates mock data for the dashboard UI.
 */

document.addEventListener('DOMContentLoaded', () => {
    initCharts();
    populateTable();
});

// Theme configuration for Chart.js
Chart.defaults.color = '#8b92a5';
Chart.defaults.font.family = "'Inter', sans-serif";

function initCharts() {
    // Trend Chart (Line)
    const trendCtx = document.getElementById('trendChart').getContext('2d');
    
    // Gradient fill for line chart
    const gradient = trendCtx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(59, 130, 246, 0.5)');
    gradient.addColorStop(1, 'rgba(59, 130, 246, 0.0)');

    new Chart(trendCtx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Violations Detected',
                data: [1200, 1900, 1500, 1750, 1400, 2200, 2500],
                borderColor: '#3b82f6',
                backgroundColor: gradient,
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#0f111a',
                pointBorderColor: '#3b82f6',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(15, 17, 26, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1,
                    padding: 12
                }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    border: { display: false }
                },
                x: {
                    grid: { display: false },
                    border: { display: false }
                }
            }
        }
    });

    // Violation Type Chart (Doughnut)
    const typeCtx = document.getElementById('typeChart').getContext('2d');
    new Chart(typeCtx, {
        type: 'doughnut',
        data: {
            labels: ['Helmet', 'Red Light', 'Seatbelt', 'Wrong Side', 'Triple Riding', 'Parking'],
            datasets: [{
                data: [45, 20, 15, 10, 5, 5],
                backgroundColor: [
                    '#3b82f6', // blue
                    '#ef4444', // red
                    '#10b981', // green
                    '#f59e0b', // yellow
                    '#8b5cf6', // purple
                    '#64748b'  // slate
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: {
                    position: 'right',
                    labels: { boxWidth: 12, usePointStyle: true, padding: 20 }
                }
            }
        }
    });
}

function populateTable() {
    const tbody = document.querySelector('#violationsTable tbody');
    
    // Mock data representing the ATVED API response
    const mockData = [
        { id: 'V-8942', time: '10:42:15 AM', cam: 'CAM-N-04', type: 'No Helmet', veh: 'Motorcycle', plate: 'MH 12 AB 1234', conf: 0.98, status: 'PENDING' },
        { id: 'V-8941', time: '10:40:22 AM', cam: 'CAM-E-12', type: 'Red Light', veh: 'Car', plate: 'MH 14 XX 9876', conf: 0.95, status: 'PENDING' },
        { id: 'V-8940', time: '10:38:05 AM', cam: 'CAM-S-01', type: 'Wrong Side', veh: 'Auto', plate: 'MH 12 YZ 4567', conf: 0.92, status: 'CONFIRMED' },
        { id: 'V-8939', time: '10:35:10 AM', cam: 'CAM-W-08', type: 'Triple Riding', veh: 'Motorcycle', plate: 'MH 12 CD 3456', conf: 0.99, status: 'CONFIRMED' },
        { id: 'V-8938', time: '10:30:45 AM', cam: 'CAM-N-02', type: 'No Seatbelt', veh: 'Truck', plate: 'MH 46 ZZ 1122', conf: 0.88, status: 'PENDING' },
    ];

    mockData.forEach(row => {
        const tr = document.createElement('tr');
        const badgeClass = row.status === 'PENDING' ? 'pending' : 'confirmed';
        
        tr.innerHTML = `
            <td>${row.time}</td>
            <td>${row.cam}</td>
            <td>${row.type}</td>
            <td>${row.veh}</td>
            <td style="font-family: monospace; font-size: 1.05rem;">${row.plate}</td>
            <td><div style="display: flex; align-items: center; gap: 8px;">
                <div style="width: 50px; height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden;">
                    <div style="width: ${row.conf * 100}%; height: 100%; background: ${row.conf > 0.95 ? 'var(--status-success)' : 'var(--accent-primary)'};"></div>
                </div>
                ${(row.conf * 100).toFixed(1)}%
            </div></td>
            <td><span class="badge ${badgeClass}">${row.status}</span></td>
            <td><button class="btn" style="padding: 4px 12px; font-size: 0.8rem; background: transparent; border: 1px solid var(--border-color);">Review</button></td>
        `;
        tbody.appendChild(tr);
    });
}
