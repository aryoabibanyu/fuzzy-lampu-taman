let x=[]
let gelap=[]
let normal=[]
let terang=[]

for(let i=0;i<=100;i+=0.5){

x.push(i)

if(i<=10) gelap.push(1)
else if(i<20) gelap.push((20-i)/10)
else gelap.push(0)

if(i<=10) normal.push(0)
else if(i<20) normal.push((i-10)/10)
else if(i<=30) normal.push(1)
else if(i<40) normal.push((40-i)/10)
else normal.push(0)

if(i<=30) terang.push(0)
else if(i<40) terang.push((i-30)/10)
else terang.push(1)

}

let data=[

{
x:x,
y:gelap,
name:"Gelap",
mode:"lines",
line:{width:4,color:"#1f77b4"},
fill:'tozeroy',
fillcolor:'rgba(31,119,180,0.2)'
},

{
x:x,
y:normal,
name:"Normal",
mode:"lines",
line:{width:4,color:"#2ca02c"},
fill:'tozeroy',
fillcolor:'rgba(44,160,44,0.2)'
},

{
x:x,
y:terang,
name:"Terang",
mode:"lines",
line:{width:4,color:"#d62728"},
fill:'tozeroy',
fillcolor:'rgba(214,39,40,0.2)'
}

]

let layout={

title:"Fungsi Keanggotaan Intensitas Cahaya",

xaxis:{title:"Lux"},

yaxis:{
title:"μ(x)",
range:[0,1.1]
},

shapes:[

{
type:'line',
x0:0,
x1:0,
y0:0,
y1:1,
line:{color:'white',width:2,dash:'dash'}
}

]

}

Plotly.newPlot('chart',data,layout)

document.getElementById('chart')
.on('plotly_hover',function(data){

let lux=data.points[0].x

fetch(`/fuzzy?lux=${lux}`)
.then(r=>r.json())
.then(res=>{

document.getElementById("info").innerHTML=

`Lux : ${lux.toFixed(2)}<br>
μ Gelap : ${res.gelap.toFixed(3)}<br>
μ Normal : ${res.normal.toFixed(3)}<br>
μ Terang : ${res.terang.toFixed(3)}`


let lamp=document.getElementById("lampu")
let status=document.getElementById("status-lampu")

if(res.gelap>res.normal && res.gelap>res.terang){

lamp.className="lamp terang"
status.innerText="Lampu Terang"

document.body.style.background="#081021"

}

else if(res.normal>res.terang){

lamp.className="lamp redup"
status.innerText="Lampu Redup"

document.body.style.background="#0a192f"

}

else{

lamp.className="lamp mati"
status.innerText="Lampu Mati"

document.body.style.background="#87CEEB"

}

})

})