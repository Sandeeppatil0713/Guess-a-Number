let random = parseInt(Math.random()*100+1);
   console.log(random);
   
   
   const submit = document.querySelector('#subt');
   const userInput = document.querySelector('#guessField');
   const guessSlot = document.querySelector('.guesses');
   const remaining = document.querySelector('.lastResult');
   const lowOrHi = document.querySelector('.lowOrHi');
   const startOver = document.querySelector('.resultParas');

   const p =document.createElement('p')
   


   let prevGuess=[]
   let numGuess = 0
   let playGame= true
   remaining.textContent = '10';
   if(playGame){
    submit.addEventListener('click',function(e){
        e.preventDefault()
        const guess = parseInt(userInput.value)
        validateGuess(guess)
    });
   }

   function validateGuess(guess){
    if(isNaN(guess)){
        alert('Please Enter a Valid Number')
    }else if(guess < 1){
        alert('Please Enter a Valid Number')
    }else if(guess > 100){
        alert('Please Enter a Number that is Less than 100')
    }
    else{
        prevGuess.push(guess)
        if(numGuess===10){
            displayGuess(guess)
            displayMessage(`Game Over.Random was ${random}`)
            endGame()
        }else{
            displayGuess(guess)
            checkGuess(guess)
        }
    }
   }


   function checkGuess(guess){
    if(guess===random){
        displayMessage(`You Won`)
        endGame()
    }else if(guess<random){
        displayMessage(`Number is Too low`)
    }else if(guess>random){
        displayMessage(`Number is Too High`)
    }
   }


   function displayGuess(guess){
    userInput.value=''
    guessSlot.innerHTML+=`${guess}-`
    numGuess++;
    document.querySelector(".lastResult").textContent = `${10 - numGuess}`;
   }


   function displayMessage(message){
    lowOrHi.innerHTML=`<h2>${message}</h2>`
   }
   function newGame(){
    const newGameBtn = document.querySelector('#newGame')
    newGameBtn.addEventListener('click',function(e){
        random=parseInt(Math.random()*100+1);
        prevGuess=[]
        numGuess=0
        guessSlot.innerHTML=''
        remaining.innerHTML=`10`;
        userInput.removeAttribute('disabled')
        startOver.removeChild(p)
        playGame=true;
    })
   }
   function endGame(){
    userInput.value=''
    userInput.setAttribute('disabled','')
    p.classList.add('button')
    p.innerHTML = `<h2 id="newGame">Start New Game</h2>`;
    startOver.appendChild(p)
    playGame=false
    document.querySelector(".lastResult").textContent = null;
    newGame()
   }