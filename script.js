var para = document.querySelector(`p`);
var characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
var text = para.innerText;

para.addEventListener(`mouseenter`,()=>{
setInterval(()=>{
var str = text.split("").map((char,index)=>{
return characters[Math.floor(Math.random()*characters.length)]
}).join("")
para.innerText = str
},100)
})