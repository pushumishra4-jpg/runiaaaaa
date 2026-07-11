
const data=[
{
img:'photos/photo1.jpg',
msg:'Haloooo😝 do u remember mee? Ya i know you dont..🥹 So here is first photo of us together that we clicked in class😝🫶'
},
{
img:'photos/photo2.jpg',
msg:'I guess aab to yaad aa gyaa hogaa😝😝🫶 To aaj aapka buday hai kyaa 🫣🫣 Ye lo ek buday wali photu aapki🫠'
},
{
img:'photos/photo3.jpg',
msg:'Schl ki slc yaad hai 🥹🥹 Bhaii tum mere bagal me kitti lambu lgti hoo thodu chotu ho jao 😝'
},
{
img:'photos/photo4.jpg',
msg:'Hamlog ko raat me ya dophar jab bhi hame time milta tha meet krne lgte rhee 🥹 Bro mereko us period ki yaad ati hai 🥹'
},
{
img:'photos/photo5.jpg',
msg:'Ye to faltu abs thee ig mereko jldi real abs dekhne ko milenge bcz tum gym janee lgii😝 Bs opposite effect na ho jaye ki muscle ke badle or haddi ho jao😂'
},
{
img:'photos/photo6.jpg',
msg:'Yaad hai tumne bola tha ki tumhe ye chahiye to me mature banke counter pr gyi thi 😝😝 Then fir ham logo ne photu click cutee siii 🫶'
},
{
img:'photos/photo7.jpg',
msg:'Abaan ki party kese ditch ki thi kuch time ke liye😝 And bahar se khakr ayee thee 🥹 And aunty ne mereko jyada khilaya pta nhi kyuu tumko bhi to khila skti thi na🥲'
},
{
img:'photos/photo8.jpg',
msg:'Then hamlog finally milne lgee the bcz me bada ho gya tha and mereko scooty chlani aa gyi thii 😝 And kitte excited the ham dono VT gyee the mast 🐢'
},
{
img:'photos/photo9.jpg',
msg:'Then ham log first time sath me ghummi ghummi gye the. Aakriti bhi thi sath me but wo matter nhi krti 😝 And movie dekhi thi and tumne uski movie bnai thi mere pr wo hai aaj bhi ❤️'
},
{
img:'photos/photo10.jpg',
msg:'🎉 Happy Birthday, Runiaaaaaaa 🫣🫣🎂Broski ykw mere liye bahot special day haii 😝😝 bcz aaj mere better half ka buday hai 😋 But mil nhi payenge still 🥲Mereko aapse kuch puchna tha... Ki aap mere sath 14th ko date pe chlengi? 🌹 Ik answer yes hoga😉Thank you so much broski mere life me anee ke liye. Aap nhi aate to me whi pagal sa nerdy sa bacha rehta 🥹Love you so much ❤️ Hamesha aise hi rehna broo 🫶😊️'
}
];

let popped=0;

const game=document.getElementById("game");

data.forEach((d,i)=>{

let b=document.createElement("div");

b.className="balloon";

b.innerHTML="🎈";

b.style.left=(5+i*9)+"%";

b.style.top=(15+(i%5)*12)+"%";

b.onclick=()=>{

b.innerHTML="💥";

setTimeout(()=>{

b.remove();

document.getElementById("img").src=d.img;

document.getElementById("msg").innerHTML=d.msg;

document.getElementById("popup").className="";

popped++;

if(popped===10){

setTimeout(()=>{

alert("❤️ Will you go on a date with me on 14th? 🌹");

},400);

}

},250);

}

game.appendChild(b);

});

function closePop(){

document.getElementById("popup").className="hide";

}
