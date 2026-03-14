/* PARTICLES */

const canvas=document.getElementById("particles");
const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];

for(let i=0;i<80;i++){
particles.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
size:Math.random()*2,
speed:Math.random()*0.4
});
}

function animate(){
ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="#70999B";

particles.forEach(p=>{
p.y+=p.speed;

if(p.y>canvas.height)p.y=0;

ctx.beginPath();
ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
ctx.fill();
});

requestAnimationFrame(animate);
}

animate();

/* CURSOR FOLLOW */

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

cursor.style.left = e.clientX + "px";
cursor.style.top = e.clientY + "px";

});
/* TYPING EFFECT */

const text="Minecraft Developer • Plugin Engineer • Server Architect";
let i=0;

function typing(){

if(i<text.length){

document.querySelector(".typing").textContent+=text.charAt(i);

i++;

setTimeout(typing,60);

}

}

typing();

/* SCROLL REVEAL */

const reveals=document.querySelectorAll(".reveal");

function reveal(){

reveals.forEach(el=>{

const windowHeight=window.innerHeight;

const elementTop=el.getBoundingClientRect().top;

if(elementTop<windowHeight-80){
el.classList.add("active");
}

});

}

window.addEventListener("scroll",reveal);

reveal();

const projectServers = {
lifesteal:[
{
ip:"play.firemc.fun",
discord:"https://discord.gg/firemc"
},
{
ip:"lifesteal.example.net",
discord:"https://discord.gg/lifesteal"
}
],

practice:[
{
ip:"practice.example.net",
discord:"https://discord.gg/practice"
}
],

skyblock:[
{
ip:"skyblock.example.net",
discord:"https://discord.gg/skyblock"
}
]

};

function openProject(type){

document.getElementById("projectModal").style.display="block";

document.getElementById("modal-title").innerText =
type.charAt(0).toUpperCase()+type.slice(1)+" Servers";

let listHTML="";

projectServers[type].forEach(server=>{

listHTML+=`
<div class="server-card">

<img class="server-icon"
src="https://api.mcsrvstat.us/icon/${server.ip}">

<div class="server-info">

<div class="server-ip">${server.ip}</div>

<button onclick="loadServer('${server.ip}')">
View Stats
</button>

<a href="${server.discord}" target="_blank">
<button class="discord-btn">
Discord
</button>
</a>

</div>

</div>
`;

});

document.getElementById("server-list").innerHTML=listHTML;

document.getElementById("server-info").innerHTML="";

}
function closeProject(){
document.getElementById("projectModal").style.display="none";
}

function loadServer(ip){

fetch(`https://api.mcsrvstat.us/2/${ip}`)
.then(res=>res.json())
.then(data=>{

let html=`<h3>${ip}</h3>`;

if(data.online){

html+=`
<p>Status: 🟢 Online</p>
<p>Players: ${data.players.online}/${data.players.max}</p>
<p>Version: ${data.version}</p>
<p>MOTD: ${data.motd.clean}</p>
`;

if(data.icon){
html+=`<img src="${data.icon}" width="64">`;
}

}else{

html+=`<p>Status: 🔴 Offline</p>`;

}

document.getElementById("server-info").innerHTML=html;

});

}


/* MAKE FUNCTIONS GLOBAL */

window.openProject = openProject;
window.closeProject = closeProject;
window.loadServer = loadServer;