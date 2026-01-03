const candidates=JSON.parse(localStorage.getItem("candidates"))||[];
const container=document.getElementById("voting_table");
// ===== VOTING END TIMER (FIXED) =====
window.onload = function () {

    const electionTime = JSON.parse(localStorage.getItem("electionTime"));
    if (!electionTime) return;

    const endTime = new Date(electionTime.end);
    const countdownEl = document.getElementById("endCountdown");

    if (!countdownEl) return;

    setInterval(() => {
        const now = new Date();
        let diff = endTime - now;

        if (diff <= 0) {
            window.location.href = "result.html";
            return;
        }

        const h = Math.floor(diff / (1000 * 60 * 60));
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);

        countdownEl.innerText =
            String(h).padStart(2, "0") + " : " +
            String(m).padStart(2, "0") + " : " +
            String(s).padStart(2, "0");

    }, 1000);
};


if(candidates.length===0){
    container.innerHTML="<p>no candidate</p>";
}
else {
    let div = document.createElement("div");
    let tableHTML = `
        <table border="1">
            <tr>
                <th>Candidate Name</th>
                <th>Party Name</th>
                <th>Party Logo</th>
                <th>Vote</th>
            </tr>
    `;

    candidates.forEach(c => {
        tableHTML += `
            <tr align="center">
                <td>${c.name}</td>
                <td>${c.party}</td>
                <td><img src="${c.imag}" alt="${c.party} logo" width="120"></td>
                <td><button onclick="submitvote('${c.id}')">Vote</button></td>
            </tr>
        `;
    });

    tableHTML += `</table>`;
    div.innerHTML = tableHTML;
    container.appendChild(div);
}

function updateTable() {
    const container = document.getElementById("voting_table");
    let tableHTML = `
        <table border="1">
            <tr>
                <th>Candidate Name</th>
                <th>Party Name</th>
                <th>Party Logo</th>
                <th>Vote</th>
            </tr>
    `;

    candidates.forEach(c => {
        tableHTML += `
            <tr align="center">
                <td>${c.name}</td>
                <td>${c.party}</td>
                <td><img src="${c.imag}" alt="${c.party} logo" width="120"></td>

                <td><button onclick="submitvote('${c.id}')">Vote</button></td>
            </tr>
        `;
    });

    tableHTML += `</table>`;
    container.innerHTML = tableHTML;
}


function submitvote(id) {
    let candidate = candidates.find(c => c.id == id);
    if (candidate) {
        candidate.votes += 1;
        localStorage.setItem("candidates", JSON.stringify(candidates));
        updateTable();
    }
    let audio = new Audio("img/buzzer.wav");
    audio.play();
    alert("Your vote has been recorded for " + candidate.name);
            setTimeout(() => {
            window.location.href = "thankyou.html";
        }, 600);
}
