let score = JSON.parse(sessionStorage.getItem('score'))|| { //USING sessionStorage instead of localStorage
            Wins:0,
            Losses:0,
            Ties:0
        }
const SE = document.querySelector('.js-stats');
SE.innerHTML=`Wins:${score.Wins}, Losses:${score.Losses}, Ties:${score.Ties} `


let isAutoPlaying = false;
let IntervalId;


function autoplay(){
    if(!isAutoPlaying){
        IntervalId = setInterval(() => {
            const playerMove = pickComputerMove();
            playGame(playerMove);
        },1000);
        isAutoPlaying=true;
        document.querySelector('.js-auto-play').innerHTML="Stop Play";
    }
    else{
        clearInterval(IntervalId);
        isAutoPlaying=false;
        document.querySelector('.js-auto-play').innerHTML="Auto Play";
    }
}

function playGame(playerMove){
    const computerMove = pickComputerMove();
    let result = '';

    if(playerMove==='Rock'){
        if(computerMove==='Rock') {
            result = 'Tie';
            score.Ties+=1;
        }
        else if(computerMove==='Paper') {
            result = 'You Loose';
            score.Losses+=1;
        }
        else if(computerMove==='Scissors') {
            result = 'You Win';
            score.Wins+=1;
        }
    }
    else if(playerMove==='Paper'){
        if(computerMove==='Rock') {
            result = 'You win';
            score.Wins+=1;
        }
        else if(computerMove==='Paper') {
            result = 'Tie';
            score.Ties+=1;
        }
        else if(computerMove==='Scissors') {
            result = 'You Loose';
            score.Losses+=1;
        }
    }
    else if(playerMove==='Scissors'){
        if(computerMove==='Rock') {
            result = 'You Loose';
            score.Losses+=1;
        }
        else if(computerMove==='Paper') {
            result = 'You Win';
            score.Wins+=1;
        }
        else if(computerMove==='Scissors') {
            result = 'Tie';
            score.Ties+=1;
        }
    }

    sessionStorage.setItem('score', JSON.stringify(score)); //USING sessionStorage instead of localStorage

    //updating the stats
    const SE = document.querySelector('.js-stats');
    SE.innerHTML=`Wins:${score.Wins}, Losses:${score.Losses}, Ties:${score.Ties} `

    //updating result
    document.querySelector('.js-result').innerHTML=result;

    //updating Choices
    document.querySelector('.js-choices').innerHTML=`You <img class="move-icon" src="Images/${playerMove}-emoji.png">  <img class="move-icon "src="Images/${computerMove}-emoji.png"> Computer `

}


function pickComputerMove(){
    let ran = Math.random();
    const CM = ''
    if(ran>=0 && ran<1/3) return 'Rock';
    if(ran>=1/3 && ran<2/3) return 'Paper';
    if(ran>=2/3 && ran<1) return 'Scissors';
}

function resetScore(){
    score.Wins=0;
    score.Losses=0;
    score.Ties=0;

    sessionStorage.setItem('score',JSON.stringify(score)); //USING sessionStorage instead of localStorage

    //updating the stats
    const SE = document.querySelector('.js-stats');
    SE.innerHTML=`Wins:${score.Wins}, Losses:${score.Losses}, Ties:${score.Ties} `

}