
let heartLeft = 2;

const button1 = document.querySelector('#button1');
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const heartLives = document.querySelector("#heartleft");
const textStuff = document.querySelector("#textstuff");

const locations = [
  {
    name: "town square",
    "button text": ["Door 1", "Door 2", "Door 3"],
    "button functions": [firstDoor, secondDoor, thirdDoor],
    text: "choose any door"
  },
  {
    name: "rock game",
    "button text": ["Rock", "Clippers", "Scrissors"],
    "button functions": [],  // You can add more later
    text: "You enter the store."
  },
];

button1.onclick = firstDoor;
button2.onclick = secondDoor;
button3.onclick = thirdDoor;
button4.onclick = forthDoor;

function firstDoor() {
  if (heartLeft >= 1) {
    heartLeft=heartLeft-1;
   
    heartLives.innerText = heartLeft;
    textStuff.innerText = "Wrong door!";
  } else {
    textStuff.innerText = "You dont have any hearts left! Return to reset lives";
  }
  
}

function secondDoor() {
    if (heartLeft >= 1) {
    heartLeft=heartLeft-1;
   
    heartLives.innerText = heartLeft;
    textStuff.innerText = "Wrong door!";
  } else {
    textStuff.innerText = "You dont have any hearts left! Return to reset lives";
  
}
}
function thirdDoor() {
  if (heartLeft >= 1) {
    
   
    heartLives.innerText = heartLeft;
    textStuff.innerText = "You have won!";
  } else {
    textStuff.innerText = "You dont have any hearts left!";
  
}
}

function forthDoor(){
    if(heartLeft >= 1){
    
    button1.innerText = "Door 1";
    button2.innerText = "Door 2";
    button3.innerText = "Door 3";
    textStuff.innerText = "Choose any door!";
    heartLives.innerText = heartLeft;
    }else{
        heartLeft=heartLeft+2;
         button1.innerText = "Door 1";
    button2.innerText = "Door 2";
    button3.innerText = "Door 3";
    textStuff.innerText = "Choose any door!";
    heartLives.innerText = heartLeft;
    }
}