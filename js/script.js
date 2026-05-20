
function login(){
let username=document.getElementById('username').value;
let password=document.getElementById('password').value;
if(username==='admin'&&password==='1234'){
window.location.href='dashboard.html';
}else{
document.getElementById('message').innerHTML='Invalid Login';
}
}

function logout(){
window.location.href='login.html';
}

const pdfUpload=document.getElementById('pdfUpload');

if(pdfUpload){
pdfUpload.addEventListener('change',function(){
const file=this.files[0];
if(file){
const fileURL=URL.createObjectURL(file);
document.getElementById('pdfViewer').src=fileURL;
}
});
}

function calculateTotal(){
let q1=Number(document.getElementById('q1').value)||0;
let q2=Number(document.getElementById('q2').value)||0;
let q3=Number(document.getElementById('q3').value)||0;
let q4=Number(document.getElementById('q4').value)||0;
let q5=Number(document.getElementById('q5').value)||0;

let total=q1+q2+q3+q4+q5;

document.getElementById('totalMarks').innerHTML='Total Marks = '+total+' / 50';
}

let seconds=0;
setInterval(function(){
seconds++;
let hrs=String(Math.floor(seconds/3600)).padStart(2,'0');
let mins=String(Math.floor((seconds%3600)/60)).padStart(2,'0');
let secs=String(seconds%60).padStart(2,'0');
let timer=document.getElementById('timer');
if(timer){
timer.innerHTML=hrs+':'+mins+':'+secs;
}
},1000);
