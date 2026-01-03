const timerEl = document.getElementById("timer");
const infoEl = document.getElementById("startInfo");

// Read election time from localStorage
const electionTime = JSON.parse(localStorage.getItem("electionTime"));

// Safety check
if (!electionTime) {
  alert("Election not scheduled yet");
  window.location.href = "clink.html";
}

const startTime = new Date(electionTime.start);
infoEl.innerText = "Start time: " + startTime.toLocaleString();

const interval = setInterval(() => {
  const now = new Date();
  let diff = startTime - now;

  // When time reaches zero → go to voting
  if (diff <= 0) {
    clearInterval(interval);
    window.location.href = "vote.html";
    return;
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  timerEl.innerText =
    String(hours).padStart(2, "0") + " : " +
    String(minutes).padStart(2, "0") + " : " +
    String(seconds).padStart(2, "0");

}, 1000);
