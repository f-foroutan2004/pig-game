'use strict'

const score0 = document.querySelector('#score--0');
const score1 = document.querySelector('#score--1');
const dice = document.querySelector('.dice');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const btnNew = document.querySelector('.btn--new');
const current0 = document.querySelector('#current--0');
const current1 = document.querySelector('#current--1');
const player0 = document.querySelector('.player--0');
const player1 = document.querySelector('.player--1');

score0.textContent = 0;
score1.textContent = 0;
dice.classList.add('hidden');

let scores=[0, 0];
let currentScore = 0;
let activePlayer = 0;
let playing = true;

const switchPlayer = function(){
    activePlayer = activePlayer === 0 ? 1 : 0 ;
    player0.classList.toggle('player--active');
    player1.classList.toggle('player--active');
}

btnRoll.addEventListener("click", function(){
    if(playing){
        let randomNum = Math.trunc(Math.random() * 6) +1;
        dice.classList.remove('hidden')
        dice.src = `./assets/images/dice-${randomNum}.png`;
            scores[activePlayer] += randomNum;
            document.querySelector(`#current--${activePlayer}`).textContent = scores[activePlayer];
            document.querySelector(`#score--${activePlayer}`).textContent = scores[activePlayer];
            if(scores[activePlayer] >= 100){
                playing = false;
                dice.classList.add('hidden');
                document.querySelector(`.player--${activePlayer}`).classList.add('player--winner');
                document.querySelector(`.player--${activePlayer}`).classList.remove('player--active');
            }else{
                switchPlayer();
            }
    }
})

btnNew.addEventListener('click', function(){
    playing = true;
    scores=[0, 0];
    dice.classList.add('hidden');
    current0.textContent = 0;
    current1.textContent = 0;
    score0.textContent = 0;
    score1.textContent = 0;
    document.querySelector(`.player--${activePlayer}`).classList.remove('player--winner');
    player0.classList.add('player--active')
    player1.classList.remove('player--active')

})