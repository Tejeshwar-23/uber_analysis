const API_URL = "http://127.0.0.1:5000";

// Chart Defaults
Chart.defaults.color = '#8b949e';
Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";

async function initDashboard() {
    // 1. Fetch Avg Distance
    fetch(`${API_URL}/trips/avg-distance`)
        .then(res => res.json())
        .then(data => {
            document.getElementById('avg-distance').innerHTML = `${data.average_miles} <span>miles</span>`;
        });

    // 2. Trips by Hour Chart
    fetch(`${API_URL}/trips/hour`)
        .then(res => res.json())
        .then(data => {
            new Chart(document.getElementById("hourChart"), {
                type: "bar",
                data: {
                    labels: Object.keys(data).map(h => `${h}:00`),
                    datasets: [{
                        label: "Trips",
                        data: Object.values(data),
                        backgroundColor: '#00ff88',
                        borderRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    plugins: { legend: { display: false } },
                    scales: {
                        y: { grid: { color: '#30363d' } },
                        x: { grid: { display: false } }
                    }
                }
            });
        });

    // 3. Trips by Weekday Chart
    fetch(`${API_URL}/trips/weekday`)
        .then(res => res.json())
        .then(data => {
            new Chart(document.getElementById("weekdayChart"), {
                type: "bar",
                data: {
                    labels: Object.keys(data),
                    datasets: [{
                        label: "Trips",
                        data: Object.values(data),
                        backgroundColor: '#00ff88',
                        borderRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    plugins: { legend: { display: false } },
                    scales: {
                        y: { grid: { color: '#30363d' } },
                        x: { grid: { display: false } }
                    }
                }
            });
        });

    // 4. Trips by Purpose Chart
    fetch(`${API_URL}/trips/purpose`)
        .then(res => res.json())
        .then(data => {
            new Chart(document.getElementById("purposeChart"), {
                type: "bar",
                data: {
                    labels: Object.keys(data),
                    datasets: [{
                        label: "Trips",
                        data: Object.values(data),
                        backgroundColor: '#7c4dff',
                        borderRadius: 4
                    }]
                },
                options: {
                    indexAxis: 'y',
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        x: { grid: { color: '#30363d' } },
                        y: { grid: { display: false } }
                    }
                }
            });
        });

    // 5. Data Preview Table
    fetch(`${API_URL}/trips/preview`)
        .then(res => res.json())
        .then(data => {
            const tbody = document.querySelector("#data-table tbody");
            tbody.innerHTML = data.map(row => `
                <tr>
                    <td>${row['START_DATE*']}</td>
                    <td>${row['CATEGORY*']}</td>
                    <td>${row['START*']}</td>
                    <td>${row['STOP*']}</td>
                    <td>${row['MILES*']}</td>
                    <td style="color: var(--accent)">${row['PURPOSE*']}</td>
                </tr>
            `).join('');
        });
}

document.addEventListener('DOMContentLoaded', initDashboard);
