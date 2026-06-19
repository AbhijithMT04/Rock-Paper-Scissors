
        let score = JSON.parse(localStorage.getItem('score')) || {
            win: 0,
            loss: 0,
            tie: 0
        };
        
         //     if (!score) {
            //         score = {
                //             win: 0,
                //             loss: 0,
                //             tie: 0
                //         };
                //    }

        document.getElementById('wins').textContent = score.win;
        document.getElementById('losses').textContent = score.loss;
        document.getElementById('ties').textContent = score.tie;

        let isAutoPlay = false;
        let intervalID;

        function autoplay() {
            if(!isAutoPlay) {
                intervalID = setInterval(function() {
                    const playmove = pickComputerMove();
                    rpsGame(playmove);
                }, 1000);
                isAutoPlay = true;
            } else {
                clearInterval(intervalID);
                isAutoPlay = false;
            }
        }

        function rpsGame(playmove) {
            let computerTurn = pickComputerMove();
            
             if (playmove === 'rock') {
                if (computerTurn === 'rock') {
                    result = 'Tie';
                } else if (computerTurn === 'paper') {
                    result = 'You Lost';
                } else if (computerTurn === 'scissors') {
                    result = 'You Win';
                }
            } 
            else if (playmove === 'paper') {
                if (computerTurn === 'rock') {
                    result = 'You Win';
                } else if (computerTurn === 'paper') {
                    result = 'Tie';
                } else if (computerTurn === 'scissors') {
                    result = 'You Lost';
                }
            } 
            else if (playmove === 'scissors') {
                if (computerTurn === 'rock') {
                    result = 'You Lost';
                } else if (computerTurn === 'paper') {
                    result = 'You Win';
                } else if (computerTurn === 'scissors') {
                    result = 'Tie';
                }
            } 


            if (result === 'You Win') {
                score.win++;
            }
            else if (result === 'You Lost') {
                score.loss++;
            }
            else if (result === 'Tie') {
                score.tie++;
            }

            localStorage.setItem('score', JSON.stringify(score));

            document.querySelector('#rps-moves').innerHTML = `You <img src="images/${playmove}-emoji.png" class="move-icon"> <img src="images/${computerTurn}-emoji.png" class="move-icon"> Computer`;
            
            updateScore();
        }
        
        function updateScore() {
            document.getElementById('wins').textContent = score.win;
            document.getElementById('losses').textContent = score.loss;
            document.getElementById('ties').textContent = score.tie;
            result_show.textContent = result;
        }

        function pickComputerMove() {
            const randomNumber = Math.random();

            let computerTurn = '';

            if (randomNumber >= 0 && randomNumber < 1 / 3) {
                computerTurn = 'rock';
            } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3 ) {
                computerTurn = 'paper';
            } else if (randomNumber >= 2/3 && randomNumber < 1) {
                computerTurn = 'scissors';
            }

            return computerTurn;

        }
        let result;
        let result_show = document.getElementById('result_show');
        let rock = document.getElementById('rock');
        let paper = document.getElementById('paper');
        let scissor = document.getElementById('scissor');

        
        let wins = document.getElementById('wins');
        let losses = document.getElementById('losses');
        let ties = document.getElementById('ties');
        
        rock.addEventListener('click', () => {
            result_show.textContent = result;
            wins.textContent = score.win;
            losses.textContent = score.loss;
            ties.textContent = score.tie;
        });
        
        paper.addEventListener('click', () => {
            result_show.textContent = result;
            wins.textContent = score.win;
            losses.textContent = score.loss;
            ties.textContent = score.tie;
        });
        
        scissor.addEventListener('click', () => {
            result_show.textContent = result;
            wins.textContent = score.win;
            losses.textContent = score.loss;
            ties.textContent = score.tie;
        });
        
        let reset = document.getElementById('reset');
        
        reset.addEventListener('click', () => {
            wins.textContent = 0;
            losses.textContent = 0;
            ties.textContent = 0;
            result_show.textContent = '';
            
            document.getElementById('rps-moves').textContent = '';
        })