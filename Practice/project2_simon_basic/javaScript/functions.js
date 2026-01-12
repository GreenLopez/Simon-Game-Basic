function getRandomInt(){
    
    let min = 1;
    let max = 4;

    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);

    return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}

function makeColorArray(colorArr){

    let num = getRandomInt();
    
    colorArr.push(num);

    return colorArr;
}

function disableColors(box1, box2, box3, box4){
    box1.style.pointerEvents = "none";
    box2.style.pointerEvents = "none";
    box3.style.pointerEvents = "none";
    box4.style.pointerEvents = "none";
}

function resetTimer(timerId3, counter){
    console.log("Reset timer with: " + timerId3);
    counter.setCounter = 6;
    clearInterval(timerId3);
}

function timeoutGameOver(counter, player, iterator, colorArr, specialTimer, timerId3, timerId4, timerId5, box1, box2, box3, box4, button, audioGameOver, audioNewHighScore, scoreBoard){
    
    let num = counter.getCounter - 1;

    console.log("Counter: " + counter.getCounter);

    if (num == 0) {

        disableColors(box1, box2, box3, box4);
        gameOverMusic(audioGameOver);

        player.setScore = colorArr.length;
        colorArr.length = 0;
        iterator.setIterator = 0;
        button.disabled = true;

        gameOverUXRanOutOfTime();

        specialTimer = setTimeout(() =>{
            player.setHighScore = player.getScore - 1;
            newHighScoreMusic(audioNewHighScore, player);
            lightScoreBoard(scoreBoard, player, timerId4, timerId5);
            displayHighScore(player);
            
            button.disabled = false;
        }, 4300);

        num = 0;
    }

    if(num <= -1){
        resetTimer(timerId3, counter);
    }

    counter.setCounter = num;
}

function newHighScoreMusic(audioNewHighScore, player){

    let num = document.getElementsByTagName("p")[2].innerHTML;
    num = parseInt(num);

    if(player.getHighScore > num ){
        audioNewHighScore.play();
    }
    
}

function gameOverUX(){

    let para = document.getElementById("currentScore");
    para.style.fontWeight = "bold";
    para.style.fontSize = "medium";
    para.innerHTML = "Wrong color   :(";

    let button = document.getElementById("start");
    button.style.fontWeight = "bolder";
    button.style.fontFamily = "'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif";
    button.innerText = "Restart";
}

function gameOverUXRanOutOfTime(){

    let para = document.getElementById("currentScore");
    para.style.fontWeight = "bold";
    para.style.fontSize = "medium";
    para.innerHTML = "You took too long :(";

    let button = document.getElementById("start");
    button.style.fontWeight = "bolder";
    button.style.fontFamily = "'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif";
    button.innerText = "Restart";
}

function gameOverMusic(audioGameOver){
    
    audioGameOver.play();
}

function resetGameOverMusic(audioGameOver){
    
    audioGameOver.currentTime = 0;
    audioGameOver.pause();
}

function checkName(paragraph, textField){

    let name = textField.value;

    name = name.trim();
    
    if(name.indexOf(" ") != -1 || name.length < 3 || name.length > 24){
        paragraph.innerText = "**Your name must be between 3 and 24 characters long. No spaces.**";
        paragraph.style.fontWeight = "800";
        paragraph.style.color = "rgba(130, 0, 190, 1)";
    }
    else{
        sessionStorage.setItem("playerName", name);
        window.location.href = "./SimonB.html";
    }
}

function getPlayerNameForSession(){
    let name = sessionStorage.getItem("playerName");
    document.getElementsByTagName("p")[1].innerHTML = name;
}

function setPlayerName(player){

    let name = sessionStorage.getItem("playerName");
    
    player.setName = name;
}

function displayHighScore(player){

    let highScore = document.getElementsByTagName("p")[2];
    highScore.innerHTML = player.getHighScore;
}

function resetHighScoreMusic(audioNewHighScore){

    audioNewHighScore.currentTime = 0;
    audioNewHighScore.pause();
}

function logoutFunc(){

    sessionStorage.clear();
    console.log("session cleared");
    window.location.href = "./login.html";
}

function lightScoreBoard(scoreBoard, player, timerId4, timerId5){

    let num = 7;

    let currentHighScore = document.getElementsByTagName("p")[2].innerHTML;
    currentHighScore = parseInt(currentHighScore);

    if(player.getHighScore > currentHighScore ){

        console.log("New high score lights");

        for(let i = 0; i < num; i++){
        
            timerId4 = setTimeout(() =>{
                scoreBoard.style.borderTopColor = "yellow";
                scoreBoard.style.borderBottomColor = "red";

                scoreBoard.style.borderLeftColor = "white";
                scoreBoard.style.borderRightColor = "white";
            }, i * 500);

            timerId5 = setTimeout(() =>{
                scoreBoard.style.borderRightColor = "green";
                scoreBoard.style.borderLeftColor = "blue";

                scoreBoard.style.borderBottomColor = "white";
                scoreBoard.style.borderTopColor = "white";

            }, (i + 0.5) * 500);
        }

        timerId5 = setTimeout(() =>{
            scoreBoard.style.borderColor = "white";
        }, num * 500);
    }
}

function pauseColorSounds(audioRed, audioBlue, audioYellow, audioGreen){
    
    audioRed.pause();
    audioBlue.pause();
    audioYellow.pause();
    audioGreen.pause();
}

function lightColors(colorArr, box1, box2, box3, box4, button, timerId, timerId3, counter, audioRed, audioBlue, audioYellow, audioGreen){

    colorArr = makeColorArray(colorArr);

    disableColors(box1, box2, box3, box4);

    for(let i = 0; i < colorArr.length; i++){
        
        button.disabled = true;
        
        timerId = setTimeout(() =>{
            button.disabled = false;

            box1.style.pointerEvents = "auto";
            box2.style.pointerEvents = "auto";
            box3.style.pointerEvents = "auto";
            box4.style.pointerEvents = "auto";
        }, colorArr.length * 725);
        
        timerId = setTimeout(() =>{
            
            switch(colorArr[i]) {
                case 1:

                    resetTimer(timerId3, counter);

                    box1.style.backgroundColor = "red";
                    
                    audioRed.currentTime = 0;
                    audioRed.pause();
                    audioRed.play();
                    break;
                case 2:
                    
                    resetTimer(timerId3, counter);

                    box2.style.backgroundColor = "blue";
                    
                    audioBlue.currentTime = 0;
                    audioBlue.pause();
                    audioBlue.play();
                    break;
                case 3:
                    
                    resetTimer(timerId3, counter);

                    box3.style.backgroundColor = "rgba(238, 255, 0, 1)";
                    audioYellow.currentTime = 0;
                    audioYellow.pause();
                    audioYellow.play();
                    break;
                case 4:
                    
                    resetTimer(timerId3, counter);

                    box4.style.backgroundColor = "rgba(6, 202, 6, 1)";
                    
                    audioGreen.currentTime = 0;
                    audioGreen.pause();
                    audioGreen.play();
                    break;
                default:

                    console.error("ERROR IN 'lightColors' FUNCTION");
                    break;
                }
        }, i * 725);

        timerId = setTimeout(() =>{
            
            switch(colorArr[i]) {
                case 1:

                    box1.style.backgroundColor = "rgb(95, 0, 0)";
                    break;
                case 2:
                    
                    box2.style.backgroundColor = "rgb(0, 0, 40)";
                    break;
                case 3:

                    box3.style.backgroundColor = "rgb(134, 134, 0)";
                    break;
                case 4:

                    box4.style.backgroundColor = "rgba(20, 73, 20, 1)";
                    break;
                default:
                    console.error("ERROR IN 'lightColors' FUNCTION");
                    break;
                }
        }, (i + 0.5) * 725);

    }

    console.log("----------------");
}

function getScore(colorArr, tempArr, userClick, darkColor, boxT, box1, box2, box3, box4, timerId, timerId2, timerId3, timerId4, timerId5, counter, iterator, player, button, audioRed, audioBlue, audioYellow, audioGreen, audioGameOver, audioNewHighScore, scoreBoard){

    if(tempArr[iterator.getIterator] != userClick){
        
        pauseColorSounds(audioRed, audioBlue, audioYellow, audioGreen)

        resetTimer(timerId3, counter);

        player.setScore = colorArr.length;
        colorArr.length = 0;
        tempArr.length = 0;
        iterator.setIterator = 0;

        button.disabled = true;
        
        gameOverMusic(audioGameOver);
        gameOverUX();

        timerId = setTimeout(() => {
            resetTimer(timerId3, counter);
            counter.setCounter = 0;
            clearInterval(timerId3);
            timerId3 = null;
        }, 3500);
        
        timerId = setTimeout(() =>{
            player.setHighScore = player.getScore - 1;
            newHighScoreMusic(audioNewHighScore, player);
            lightScoreBoard(scoreBoard, player, timerId4, timerId5);
            displayHighScore(player);
            button.disabled = false;
            
        }, 4300);

    }
    else{       
        iterator.setIterator = iterator.getIterator + 1;

            if(iterator.getIterator == tempArr.length){

                button.disabled = true;

                resetTimer(timerId3, counter);

                timerId2 = setTimeout(() =>{

                    player.setScore = tempArr.length;

                    box1.style.backgroundColor = "rgb(95, 0, 0)";
                    box2.style.backgroundColor = "rgb(0, 0, 40)";
                    box3.style.backgroundColor = "rgb(134, 134, 0)";
                    box4.style.backgroundColor = "rgba(20, 73, 20, 1)";

                    let para = document.getElementById("currentScore");
                    para.innerHTML = player.getScore;
                }, 750);
                
                timerId2 = setTimeout(() =>{

                    console.log("Player score: " + player.getScore);

                    iterator.setIterator = 0;

                    timerId2 = setTimeout(() =>{
                        darkColor = boxT;
                    }, 0);

                    timerId2 = setTimeout(() =>{

                        lightColors(colorArr, box1, box2, box3, box4, button, timerId, timerId3, counter, audioRed, audioBlue, audioYellow, audioGreen);
                    }, 0);
            }, 1500);       
        }   
    }
}

export{getRandomInt, makeColorArray, disableColors, resetTimer, timeoutGameOver, gameOverUX, lightColors, getScore, checkName, getPlayerNameForSession, logoutFunc, setPlayerName, displayHighScore, resetGameOverMusic, resetHighScoreMusic, newHighScoreMusic, pauseColorSounds};