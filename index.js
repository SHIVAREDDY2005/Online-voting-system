document.getElementById("numCandidates").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    createCandidateInputs();
  }
});

function toBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}

function createCandidateInputs(){
    let n = document.getElementById("numCandidates").value;
    let container = document.getElementById("candidates");
    container.innerHTML = "";

    for(let i=1;i<=n;i++){
        container.innerHTML +=
        `Candidate name :
         <input type='text' id='cad${i}'>
         Party name :
         <input type='text' id='party${i}'>
         Party image
         <input id='partyimg${i}' type="file" accept="image/*">
         <br><br>`;
    }

    container.innerHTML += `<button onclick="saveCandidates(${n})">Save Candidates</button>`;
}

let candidates = JSON.parse(localStorage.getItem("candidates")) || [];

async function saveCandidates(n){

    // 🔹 NEW: get time values
    let startTime = document.getElementById("startTime").value;
    let endTime   = document.getElementById("endTime").value;

    if (!startTime || !endTime) {
        alert("Please select voting start and end time");
        return;
    }

    // 🔹 NEW: save election time
    localStorage.setItem("electionTime", JSON.stringify({
        start: startTime,
        end: endTime
    }));

    // existing logic
    candidates.length = 0;

    for(let i=1;i<=n;i++){
        let name = document.getElementById("cad"+i).value;
        let party = document.getElementById("party"+i).value;
        let fileInput = document.getElementById("partyimg"+i);
        let imag = "";

        if (fileInput.files[0]) {
            imag = await toBase64(fileInput.files[0]);
        }

        candidates.push({
            id: i,
            name,
            party,
            imag,
            votes: 0
        });
    }

    localStorage.setItem("candidates", JSON.stringify(candidates));

    alert("Candidates and voting time saved!");

    // 🔹 OPTIONAL but recommended
    window.location.href = "countdown.html";
}
