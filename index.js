//left dice ke liye
var randomNumber1 = Math.floor(Math.random()*6)+1;
console.log(randomNumber1);

var randomDiceImg = "dice" +randomNumber1+ ".png";
var image1 = document.querySelector(".img1");
image1.setAttribute("src",randomDiceImg);

//right dice ke liye
var randomNumber2 = Math.floor(Math.random()*6)+1; //mathfloor=rounf off krta
console.log(randomNumber2);

var randomDiceImg2 = "dice" +randomNumber2+ ".png"; // ex = dice+3+.png= dice3.png
var image2 = document.querySelector(".img2");//img2 ko selectkro
image2.setAttribute("src",randomDiceImg2); //replace krega

//Now....
//winner logic
var title = document.querySelector("h1"); // h1 ko select kr liye
if(randomNumber1>randomNumber2){
    title.innerHTML= "🙌Player1 Wins!"
}else if(randomNumber2>randomNumber1){
    title.innerHTML="👌Player2 Wins!"
}else {
    title.innerHTML ="🤷‍♀️Draw!"
}
