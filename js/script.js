let drivers = [];
const schedule = [
  ["NOV","14","Bristol Motor Speedway","Round 09 · Short track showdown","UP NEXT"],
  ["NOV","21","Martinsville Speedway","Round 10 · The paperclip","UPCOMING"],
  ["DEC","05","Phoenix Raceway","Round 11 · Desert night race","UPCOMING"],
  ["DEC","12","Homestead-Miami Speedway","Round 12 · Championship stretch","UPCOMING"],
  ["DEC","19","Richmond Raceway","Round 13 · Under the lights","UPCOMING"]
];
const results = [
  ["R08","October 31","Talladega Superspeedway","Tyler Mason","#24",42],
  ["R07","October 17","Charlotte Motor Speedway","Ryan Collins","#18",41],
  ["R06","October 03","Kansas Speedway","Jason Parker","#88",40],
  ["R05","September 19","Darlington Raceway","Michael Reed","#4",39],
  ["R04","September 05","Atlanta Motor Speedway","Tyler Mason","#24",42]
];
const stories = [
  ["RACE RECAP","Mason holds the line in a Bristol thriller","A late restart set up a memorable finish as the championship leader kept his cool under pressure.","November 8, 2026","https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=900&q=80"],
  ["DRIVER SPOTLIGHT","Inside the preparation behind a top-five run","A closer look at the focus, teamwork, and details that make a strong race weekend.","November 1, 2026","https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=80"],
  ["RACE PREVIEW","Bristol brings the season's next big test","The tight oval is ready to test patience, precision, and racecraft in Round Nine.","October 28, 2026","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"],
  ["LEAGUE NEWS","The championship picture tightens","The points battle is heating up as the field heads into the second half of the season.","October 20, 2026","https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80"],
  ["COMMUNITY","More than a finish line","VALOR competitors bring sportsmanship and a shared love of racing to every event.","October 12, 2026","https://images.unsplash.com/photo-1532906619279-a4b7267daa97?auto=format&fit=crop&w=900&q=80"]
];
async function initializeSite(){
  const response = await fetch("data/drivers.json");
  if (!response.ok) throw new Error(`Could not load data/drivers.json (${response.status})`);
  drivers = await response.json();
  const $ = s => document.querySelector(s);
const carClass = n => n===24||n===4?"blue":n===18||n===21?"red":"silver";

function showPage(id){
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===id));
  document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.page===id));
  $("#mainNav").classList.remove("open");
  $("#menuToggle").setAttribute("aria-expanded","false");
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-page]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();showPage(a.dataset.page)}));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
$("#menuToggle").addEventListener("click",()=>{const open=$("#mainNav").classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open))});

function renderDrivers(){
  const q=($("#driverSearch")?.value||"").toLowerCase();
  const sort=$("#driverSort")?.value||"points";
  const list=drivers.filter(d=>`${d.name} ${d.n} ${d.team}`.toLowerCase().includes(q)).sort((a,b)=>sort==="name"?a.name.localeCompare(b.name):sort==="number"?a.n-b.n:b.points-a.points);
  $("#driverGrid").innerHTML=list.map((d,i)=>`<article class="driver-card"><div class="driver-avatar">${String(d.n).padStart(2,"0")}</div><div><h3>${d.name}</h3><p>${d.team} · Car #${d.n}</p></div><div class="driver-stat"><b>${d.points}</b><small>CHAMPIONSHIP PTS</small></div></article>`).join("")||"<p>No drivers match that search.</p>";
}
$("#driverSearch").addEventListener("input",renderDrivers);
$("#driverSort").addEventListener("change",renderDrivers);
renderDrivers();

const sorted=[...drivers].sort((a,b)=>b.points-a.points);
$("#standingsBody").innerHTML=sorted.map((d,i)=>`<tr><td>${String(i+1).padStart(2,"0")}</td><td><span class="car-number ${carClass(d.n)}">${d.n}</span></td><td>${d.name}</td><td>${d.starts}</td><td>${d.wins}</td><td>${d.top5}</td><td><strong>${d.points}</strong></td><td>${i===0?"—":`-${sorted[0].points-d.points}`}</td></tr>`).join("");

$("#scheduleList").innerHTML=schedule.map(e=>`<article class="event-row"><div class="event-date"><b>${e[1]}</b><small>${e[0]}</small></div><div><h3>${e[2]}</h3><p>${e[3]}</p></div><span class="event-status">${e[4]}</span><button class="btn btn-blue" onclick="alert('Event details for ${e[2]} will be added when the official schedule is finalized.')">Event info →</button></article>`).join("");

function renderResults(){
 const q=($("#resultSearch")?.value||"").toLowerCase();
 $("#resultsList").innerHTML=results.filter(r=>r.join(" ").toLowerCase().includes(q)).map(r=>`<article class="result-row"><div class="result-round">${r[0]}<p>${r[1]}</p></div><div><h3>${r[2]}</h3><p>VALOR 2026 · OFFICIAL RACE RESULT</p></div><div class="result-winner">🏆 ${r[3]}<small>WINNER · ${r[4]}</small></div><div class="result-points">${r[5]}<small>POINTS</small></div></article>`).join("")||"<p>No results match that search.</p>";
}
$("#resultSearch").addEventListener("input",renderResults);renderResults();

$("#newsroomGrid").innerHTML=stories.map(s=>`<article class="story-card"><div class="story-image" style="background-image:url('${s[4]}')"></div><div class="story-body"><span class="tag">${s[0]}</span><h3>${s[1]}</h3><p>${s[2]}</p><small>${s[3]} · VALOR NEWS</small></div></article>`).join("");

}

initializeSite().catch(error => {
  console.error("VALOR site initialization failed:", error);
  const grid = document.querySelector("#driverGrid");
  if (grid) grid.textContent = "Driver data could not be loaded. Run this site through a local web server.";
  const standings = document.querySelector("#standingsBody");
  if (standings) standings.innerHTML = '<tr><td colspan="8">Driver data could not be loaded.</td></tr>';
});
