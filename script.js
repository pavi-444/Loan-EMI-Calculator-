let chart;

function calculateEMI() {
    const P = +loanAmount.value;
    const rate = +interestRate.value / 12 / 100;
    const N = +tenure.value;

    const EMI = (P * rate * Math.pow(1 + rate, N)) /
                (Math.pow(1 + rate, N) - 1);

    let balance = P;
    let totalInterest = 0;
    tableBody.innerHTML = "";

    for (let i = 1; i <= N; i++) {
        let interest = balance * rate;
        let principal = EMI - interest;
        balance -= principal;
        totalInterest += interest;

        tableBody.innerHTML += `
        <tr>
            <td>${i}</td>
            <td>₹${EMI.toFixed(2)}</td>
            <td>₹${principal.toFixed(2)}</td>
            <td>₹${interest.toFixed(2)}</td>
            <td>₹${balance.toFixed(2)}</td>
        </tr>`;
    }

    emi.innerText = `₹${EMI.toFixed(2)}`;
    interest.innerText = `₹${totalInterest.toFixed(2)}`;
    total.innerText = `₹${(EMI * N).toFixed(2)}`;
    result.style.display = "block";

    drawChart(P, totalInterest);
}

function drawChart(principal, interest) {
    if (chart) chart.destroy();

    chart = new Chart(pieChart, {
        type: "pie",
        data: {
            labels: ["Principal", "Interest"],
            datasets: [{
                data: [principal, interest],
                backgroundColor: ["#2563eb", "#dc2626"]
            }]
        }
    });
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
