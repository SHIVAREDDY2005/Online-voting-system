// ==============================
// LOAD & SORT CANDIDATES
// ==============================
let candidates = JSON.parse(localStorage.getItem("candidates")) || [];

// Safety check
if (candidates.length === 0) {
  document.getElementById("results_table").innerHTML =
    "<p style='text-align:center;font-size:18px;'>No candidates available.</p>";
  throw new Error("No candidates found");
}

// Sort candidates by votes (descending)
candidates.sort((a, b) => b.votes - a.votes);

// ==============================
// WINNER SECTION
// ==============================
const winnerBox = document.getElementById("winner");
const winner = candidates[0];

winnerBox.innerHTML = `
  <div class="winner-info">
    <h2>🥇 ${winner.name}</h2>
    <p>${winner.party}</p>
  </div>

  <div class="winner-votes">
    ${winner.votes} Votes
  </div>

  <div class="winner-logo">
    <img src="${winner.imag}" alt="${winner.party}">
  </div>
`;

// ==============================
// RESULTS TABLE
// ==============================
const container = document.getElementById("results_table");

let tableHTML = `
  <table>
    <tr>
      <th>Rank</th>
      <th>Candidate</th>
      <th>Party</th>
      <th>Votes</th>
    </tr>
`;

// Loop through all candidates
candidates.forEach((c, index) => {
  tableHTML += `
    <tr>
      <td class="rank">${index + 1}</td>
      <td class="name">${c.name}</td>
      <td class="party-logo">
        <img src="${c.imag}" alt="${c.party}">
        <div>${c.party}</div>
      </td>
      <td>${c.votes}</td>
    </tr>
  `;
});

tableHTML += `</table>`;

container.innerHTML = tableHTML;
