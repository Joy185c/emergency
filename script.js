// Initial counters
let heart = 0;
let coins = 100;
let copies = 0;

// Navbar elements
const heartBadge = document.querySelector("#heartCount .num");
const coinBadge  = document.querySelector("#coinCount .num");
const copyBadge  = document.querySelector("#copyCount .num");

// History elements
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistory");

// Utility: show alert
function showAlert(msg){ window.alert(msg); }

// Utility: copy to clipboard with fallback
async function copyToClipboard(text){
  try{
    await navigator.clipboard.writeText(text);
    return true;
  }catch{
    // fallback
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

// Heart buttons
document.querySelectorAll(".heart-btn").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    heart++;
    heartBadge.textContent = heart;
  });
});

// Copy buttons
document.querySelectorAll(".card").forEach(card=>{
  const copyBtn = card.querySelector(".copy-btn");
  copyBtn.addEventListener("click", async ()=>{
    const number = card.dataset.number || card.querySelector(".number").textContent.trim();
    const ok = await copyToClipboard(number);
    if(ok){
      copies++;
      copyBadge.textContent = copies;
      showAlert(`Copied: ${number}`);
    }else{
      showAlert("Copy failed. Try again.");
    }
  });
});

// Call buttons
document.querySelectorAll(".card").forEach(card=>{
  const callBtn = card.querySelector(".call-btn");
  callBtn.addEventListener("click", ()=>{
    const service = card.dataset.service || card.querySelector(".title").textContent.trim();
    const number  = card.dataset.number  || card.querySelector(".number").textContent.trim();

    // coin check
    if(coins < 20){
      showAlert("Not enough coins to make a call. You need at least 20.");
      return;
    }

    // deduct
    coins -= 20;
    coinBadge.textContent = coins;

    // alert
    showAlert(`Calling ${service} at ${number}`);

    // time string
    const now = new Date();
    const time = now.toLocaleTimeString([], {hour:"2-digit", minute:"2-digit", second:"2-digit"});
    const date = now.toLocaleDateString();

    // add to history
    const li = document.createElement("li");
    const left = document.createElement("span");
    left.textContent = `${service} — ${number}`;
    const right = document.createElement("span");
    right.className = "history-time";
    right.textContent = `${date} • ${time}`;
    li.append(left, right);
    historyList.prepend(li); // newest first
  });
});

// Clear history
clearHistoryBtn.addEventListener("click", ()=>{
  historyList.innerHTML = "";
});
