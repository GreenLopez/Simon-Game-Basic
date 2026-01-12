import{
    disableColors,
    resetTimer,
    timeoutGameOver,
    lightColors,
    getScore,
    getPlayerNameForSession,
    logoutFunc,
    setPlayerName,
    resetGameOverMusic,
    resetHighScoreMusic,
    pauseColorSounds
}from './functions.js';

let iterator = {
    value: 0,

    get getIterator(){
       return this.value;
    },

    set setIterator(num){
        this.value = num;
    }
};

let counter = {
    value: 6,
    badCounter: false,

    get getCounter(){
       return this.value;
    },

    set setCounter(num){
        this.value = num;
    },

    get getBadCounter(){
        return this.badCounter;
    },

    set setBadCounter(boolValue){
        this.badCounter = boolValue;
    }
};

let player = {

    name: null,
    score: 0,
    highScore: 0,

    get getName(){
        return this.name;
    },
    get getScore(){
        return this.score;
    },

    set setName(word){
        this.name = word;
    },
    set setScore(num){
        this.score = num;
    },

    get getHighScore(){
        return this.highScore;
    },
    set setHighScore(score){
        
        if(score > this.highScore){
            this.highScore = score; 
        }
    }
};

let timerId = null;
let timerId2 = null;
let timerId3 = null;
let timerId4 = null;
let timerId5 = null;
let specialTimer = null;
let button = document.getElementById("start");
let logoutButton = document.getElementById("logOut");

let box1 = document.getElementById("red");
let box2 = document.getElementById("blue");
let box3 = document.getElementById("yellow");
let box4 = document.getElementById("green");

let scoreBoard = document.getElementById("scoreBoard");

let audioRed = new Audio("../data/Red.wav");
let audioBlue = new Audio("../data/Blue.wav");
let audioYellow = new Audio("../data/Yellow.wav");
let audioGreen = new Audio("../data/Green.wav");
let audioGameOver = new Audio("../data/Game_Over.wav");
let audioNewHighScore = new Audio("../data/newHighScore.wav");

let colorArr = [];
let tempArr = [];

disableColors(box1, box2, box3, box4);
getPlayerNameForSession();
setPlayerName(player);

//------------------------------------------------------------------------------------------

button.addEventListener("mousedown", event =>{

    colorArr.length = 0;
    tempArr.length = 0;
    player.setScore = 0;
    iterator.setIterator = 0;
    counter.setBadCounter = false;

    let para = document.getElementById("currentScore");

    para.innerHTML = 0;
    para.style.fontWeight = "bold";
    para.style.fontSize = "x-large";

    button.innerText = "Restart";

    resetGameOverMusic(audioGameOver);
    resetHighScoreMusic(audioNewHighScore);

    lightColors(colorArr, box1, box2, box3, box4, button, timerId, timerId3, counter, audioRed, audioBlue, audioYellow, audioGreen);
    timerId3 = setInterval(() => timeoutGameOver(counter, player, iterator, colorArr, specialTimer, timerId3, timerId4, timerId5, box1, box2, box3, box4, button, audioGameOver, audioNewHighScore, scoreBoard), 1000);
});

logoutButton.addEventListener("click", event => {
    logoutFunc();
});

//-----------------------------------------------------------------------------

box1.addEventListener("mouseover", event =>{
    box1.style.border = "5px solid";
    box1.style.borderColor = "rgba(6, 202, 6, 1)";
});
box1.addEventListener("mouseleave", event =>{
    box1.style.border = "0px solid";
    box1.style.backgroundColor = "rgb(95, 0, 0)";
})

box1.addEventListener("mousedown", event=>{

    box1.style.backgroundColor = "red";
    box1.style.border = "0 solid";

    pauseColorSounds(audioRed, audioBlue, audioYellow, audioGreen);
    audioRed.currentTime = 0;
    audioRed.play();

    tempArr = colorArr;
    let userClick = 1;
    
    
    getScore(colorArr, tempArr, userClick, "rgb(95, 0, 0)", box1.style.backgroundColor, box1, box2, box3, box4, timerId, timerId2, timerId3, timerId4, timerId5, counter, iterator, player, button, audioRed, audioBlue, audioYellow, audioGreen, audioGameOver, audioNewHighScore, scoreBoard);
    resetTimer(timerId3, counter);
    timerId3 = setInterval(() => timeoutGameOver(counter, player, iterator, colorArr, specialTimer, timerId3, timerId4, timerId5, box1, box2, box3, box4, button, audioGameOver, audioNewHighScore, scoreBoard), 1000);
});
box1.addEventListener("mouseup", event=>{
    
    if(iterator.getIterator == colorArr.length){
        disableColors(box1, box2, box3, box4);
    }

    box1.style.backgroundColor = "rgb(95, 0, 0)";
    box1.style.border = "5px solid";
    box1.style.borderColor = "rgba(6, 202, 6, 1)";
});

//----------------------------------------------------------------------------

box2.addEventListener("mouseover", event =>{
    box2.style.border = "5px solid";
    box2.style.borderColor = "red";
});
box2.addEventListener("mouseleave", event =>{
    box2.style.border = "0px solid";
    box2.style.backgroundColor = "rgb(0, 0, 40)";
})

box2.addEventListener("mousedown", event=>{

    box2.style.backgroundColor = "blue";
    box2.style.border = "0 solid";

    pauseColorSounds(audioRed, audioBlue, audioYellow, audioGreen);
    audioBlue.currentTime = 0;
    audioBlue.play();

    tempArr = colorArr;
    let userClick = 2;
    
    
    getScore(colorArr, tempArr, userClick, "rgb(0, 0, 40)", box2.style.backgroundColor, box1, box2, box3, box4, timerId, timerId2, timerId3, timerId4, timerId5, counter, iterator, player, button, audioRed, audioBlue, audioYellow, audioGreen, audioGameOver, audioNewHighScore, scoreBoard);
    resetTimer(timerId3, counter);
    timerId3 = setInterval(() => timeoutGameOver(counter, player, iterator, colorArr, specialTimer, timerId3, timerId4, timerId5, box1, box2, box3, box4, button, audioGameOver, audioNewHighScore, scoreBoard), 1000);
});
box2.addEventListener("mouseup", event=>{
    
    if(iterator.getIterator == colorArr.length){
        disableColors(box1, box2, box3, box4);
    }

    box2.style.backgroundColor = "rgb(0, 0, 40)";
    box2.style.border = "5px solid";
    box2.style.borderColor = "red";
});

//------------------------------------------------------------------------------

box3.addEventListener("mouseover", event =>{
    box3.style.border = "5px solid";
    box3.style.borderColor = "blue";
});
box3.addEventListener("mouseleave", event =>{
    box3.style.border = "0px solid";
    box3.style.backgroundColor = "rgb(134, 134, 0)";
})

box3.addEventListener("mousedown", event=>{

    box3.style.backgroundColor = "rgba(238, 255, 0, 1)";
    box3.style.border = "0 solid";


    pauseColorSounds(audioRed, audioBlue, audioYellow, audioGreen);
    audioYellow.currentTime = 0;
    audioYellow.play();
    
    tempArr = colorArr;
    let userClick = 3;
    
    
    getScore(colorArr, tempArr, userClick, "rgb(134, 134, 0)", box3.style.backgroundColor, box1, box2, box3, box4, timerId, timerId2, timerId3, timerId4, timerId5, counter, iterator, player, button, audioRed, audioBlue, audioYellow, audioGreen, audioGameOver, audioNewHighScore, scoreBoard);
    resetTimer(timerId3, counter);
    timerId3 = setInterval(() => timeoutGameOver(counter, player, iterator, colorArr, specialTimer, timerId3, timerId4, timerId5, box1, box2, box3, box4, button, audioGameOver, audioNewHighScore, scoreBoard), 1000);
});
box3.addEventListener("mouseup", event=>{

    if(iterator.getIterator == colorArr.length){
        disableColors(box1, box2, box3, box4);
    }

    box3.style.backgroundColor = "rgb(134, 134, 0)";
    box3.style.border = "5px solid";
    box3.style.borderColor = "blue";
});

//-------------------------------------------------------------------------------

box4.addEventListener("mouseover", event =>{
    box4.style.border = "5px solid";
    box4.style.borderColor = "rgba(238, 255, 0, 0.92)";
});
box4.addEventListener("mouseleave", event =>{
    box4.style.border = "0px solid";
    box4.style.backgroundColor = "rgba(20, 73, 20, 1)";//
})

box4.addEventListener("mousedown", event=>{

    box4.style.backgroundColor = "rgba(6, 202, 6, 1)";//
    box4.style.border = "0 solid";


    pauseColorSounds(audioRed, audioBlue, audioYellow, audioGreen);
    audioGreen.currentTime = 0;
    audioGreen.play();

    tempArr = colorArr;
    let userClick = 4
    
    getScore(colorArr, tempArr, userClick, "rgb(20, 73, 20, 1)", box4.style.backgroundColor, box1, box2, box3, box4, timerId, timerId2, timerId3, timerId4, timerId5, counter, iterator, player, button, audioRed, audioBlue, audioYellow, audioGreen, audioGameOver, audioNewHighScore, scoreBoard);
    resetTimer(timerId3, counter); 
    timerId3 = setInterval(() => timeoutGameOver(counter, player, iterator, colorArr, specialTimer, timerId3, timerId4, timerId5, box1, box2, box3, box4, button, audioGameOver, audioNewHighScore, scoreBoard), 1000);
});
box4.addEventListener("mouseup", event=>{

    if(iterator.getIterator == colorArr.length){
        disableColors(box1, box2, box3, box4);
    }

    box4.style.backgroundColor = "rgba(20, 73, 20, 1)";
    box4.style.border = "5px solid";
    box4.style.borderColor = "rgba(238, 255, 0, 1)";
});