const firstText =
`𝚈𝚘𝚞𝚛 𝚜𝚖𝚒𝚕𝚎 𝚒𝚜 𝚊𝚜 𝚋𝚎𝚊𝚞𝚝𝚒𝚏𝚞𝚕 𝚊𝚜 𝚁𝚘𝚜𝚎 🌹

𝙸 𝚑𝚊𝚟𝚎 𝚂𝚘𝚖𝚎𝚝𝚑𝚒𝚗𝚐 𝙵𝚘𝚛 𝚢𝚘𝚞 𝚂𝚖𝚒𝚕𝚎`;

const muskaanText =
`𝙸 𝚠𝚊𝚗𝚝 𝚘𝚗𝚕𝚢 𝚖𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗 🤍

𝚖𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗 𝚖𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗
𝚖𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗 𝚖𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗
𝚖𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗 𝚖𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗
𝚖𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗 𝚖𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗
𝚖𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗 𝚖𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗
𝚖𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗 𝚖𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗

𝚋𝚊𝚜 𝚖𝚞𝚜𝚔𝚊𝚊𝚗𝚗𝚗 𝚌𝚑𝚊𝚑𝚒𝚢𝚎 𝚖𝚞𝚓𝚑𝚎 😭🤍`;

function startAnimation(){

document.getElementById("startScreen").style.display = "none";

document.getElementById("mainPage").style.display = "flex";

setTimeout(typeFirstText,8000);

}

/* FIRST PAGE TEXT */

let i = 0;

function typeFirstText(){

let typing = setInterval(()=>{

document.getElementById("typing").innerHTML += firstText.charAt(i);

i++;

if(i >= firstText.length){

clearInterval(typing);

document.getElementById("clickBtn").style.display = "block";

}

},50);

}

/* NEXT PAGE */

function openNextPage(){

document.getElementById("mainPage").style.display = "none";

document.getElementById("nextPage").style.display = "flex";

typeMuskaan();

}

/* MUSKAAN TEXT */

function typeMuskaan(){

let j = 0;

let typing2 = setInterval(()=>{

document.getElementById("muskaanText").innerHTML += muskaanText.charAt(j);

j++;

if(j >= muskaanText.length){

clearInterval(typing2);

}

},45);

}