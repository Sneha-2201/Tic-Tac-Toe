

let boxes = document.querySelectorAll('.box');
let resetBtn = document.querySelector('#reset');
let newGameBtn = document.querySelector('#new-btn');
let msg = document.querySelector('#msg');
let msgContainer = document.querySelector('.msg-container');

let turnO = true; // player X and O
let count = 0; // to count the number of moves

// Winning combinations
const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const resetGame = () => {
    turnO = true;
    count = 0;  
    enableBoxes();
    msgContainer.classList.add('hide');
};

boxes.forEach((box) => {
    box.addEventListener('click', () => {
        if (turnO) {
            box.innerText = 'O';
            turnO = false;
        } else {
            box.innerText = 'X';
            turnO = true;
        }
        box.disabled = true;
        count++;

        let isWinner = checkWinner();

        if(count==9 && !isWinner){
            gameDraw();
        }   
    });
});

const gameDraw = () => {
    msg.innerText = "It's a Draw!";
    msgContainer.classList.remove('hide');
    disabledBoxes();
};

const disabledBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = true;
        
        
    });
};

const enableBoxes = () => {
    boxes.forEach((box) => {
        box.innerText = '';
        box.disabled = false;
        
    });
};

const checkWinner = () => {
    for(let pattern of winPatterns){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val !== '' && pos2val !== '' && pos3val !== ''){
            if(pos1val === pos2val && pos2val === pos3val){
                msg.innerText = `Player ${pos1val} wins!`;
                msgContainer.classList.remove('hide');
                disabledBoxes();
                return true;
            }
        }
    }
};
newGameBtn.addEventListener('click', resetGame);
resetBtn.addEventListener('click', resetGame);