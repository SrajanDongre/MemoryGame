const moves = document.getElementById("moves-count");
const timeValue = document.getElementById("time");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const boardCont = document.querySelector(".board-container");
const result = document.getElementById("result");
const controls= document.querySelector(".controls-cont");

let cards;
let interval;
let firstCard = false;
let secondCard = false;

const items = [
    {name:"p1",image:"images/pokemon1.png"},
    {name:"p2",image:"images/pokemon2.jpg"},
    {name:"p3",image:"images/pokemon3.jpg"},
    {name:"p4",image:"images/pokemon4.jpg"},
    {name:"p5",image:"images/pokemon5.jpg"},
    {name:"p6",image:"images/pokemon6.jpg"},
    {name:"p7",image:"images/pokemon7.png"},
    {name:"p8",image:"images/pokemon8.jpg"},
    {name:"p9",image:"images/pokemon9.png"},
    {name:"p10",image:"images/pokemon10.png"},
    {name:"p11",image:"images/pokemon11.webp"},
    {name:"p12",image:"images/pokemon12.png"},
    {name:"p13",image:"images/pokemon13.png"},
    {name:"p14",image:"images/pokemon14.webp"},
    {name:"p15",image:"images/pokemon15.jpg"},
    {name:"p16",image:"images/pokemon16.png"},
    {name:"p17",image:"images/pokemon17.jpg"}, 
    {name:"p18",image:"images/pokemon18.jpg"},
    {name:"p19",image:"images/pokemon19.png"},
    {name:"p20",image:"images/pokemon20.png"},
    {name:"p21",image:"images/pokemon21.png"},
    {name:"p22",image:"images/pokemon22.jpg"},
    {name:"p23",image:"images/pokemon23.png"},
    {name:"p24",image:"images/pokemon24.jpg"},
    {name:"p25",image:"images/pokemon25.png"},
]

let seconds = 0, minutes = 0;

let movesCount = 0, winCount = 0;

const timeGenerator = () => {
    seconds += 1;

    if (seconds >= 60){
        minutes += 1;
        seconds = 0;
    }

    let secondsValue = seconds < 10 ? `0${seconds}`: seconds;
    let minutesValue = minutes < 10 ? `0${minutes}`: minutes;
    
    timeValue.innerHTML = `<span>Time: </span>${minutesValue}:${secondsValue}`;
};

const movesCounter = () => {
    movesCount += 1;
    moves.innerHTML = `<span>Moves: </span>${movesCount}`;
};

const generateRandom = (size = 4) => {
    let tempArray = [...items];
    let cardValues = [];

    size =(size * size) / 2;

    for(let i = 0; i < size; i++){
        const randomIndex = Math.floor(Math.random() * tempArray.length);
        cardValues.push(tempArray[randomIndex]);
        tempArray.splice(randomIndex , 1);
    }
    return cardValues;
};

const matrixGenerator = (cardValues, size = 4) => {
    boardCont.innerHTML = "";
    cardValues = [...cardValues,...cardValues];

    cardValues.sort(() => Math.random() - 0.5);
    for (let i = 0; i <size * size; i++){
        boardCont.innerHTML +=`
            <div class="card-cont" data-card-value="${cardValues[i].name}">
                <div class="card-before"><img class="front-img" src="images/pokeball.png"/></div>
                <div class="card-after"><img class="back-img" src="${cardValues[i].image}"/></div>
            </div>
        `;
    }

    boardCont.style.gridTemplateColumns = `repeat(${size},auto)`;

    cards =  document.querySelectorAll(".card-cont");
    cards.forEach((card) => {
        card.addEventListener("click", () => {

            if(!card.classList.contains("matched")){
                card.classList.add("flipped");

                if(!firstCard){
                    firstCard = card;
                    firstCardValue = card.getAttribute("data-card-value");
                }
                else{
                    movesCounter();

                    secondCard = card;
                    let secondCardValue = card.getAttribute("data-card-value");

                    if(firstCardValue == secondCardValue){
                        firstCard.classList.add("matched");
                        secondCard.classList.add("matched");

                        firstCard = false;

                        winCount += 1;

                        if(winCount == Math.floor(cardValues.length / 2)){
                            result.innerHTML = `       
                                <h2>Congratulations!</h2>
                                <h2>You Won!</h2>
                                <h4>Moves: ${movesCount}</h4>
                            `;
                            stopGame();
                        }
                    }else{
                        let [tempFirst, tempSecond] = [firstCard, secondCard];
                        firstCard = false;
                        secondCard = false;
   
                        let delay = setTimeout(() => {
                            tempFirst.classList.remove("flipped");
                            tempSecond.classList.remove("flipped");
                        }, 900);
                    }
                }
            }
        });
    });
};

startBtn.addEventListener("click", () => {
    movesCount = 0;
    seconds = 0;
    minutes = 0;

    controls.classList.add("hide");
    stopBtn.classList.remove("hide");
    startBtn.classList.add("hide");

    interval = setInterval(timeGenerator, 1000);

    moves.innerHTML = `<span>Moves:</span> ${movesCount}`;
    initializer();
});

stopBtn.addEventListener("click",
    (stopGame = () => {
        controls.classList.remove("hide");
        stopBtn.classList.add("hide");
        startBtn.classList.remove("hide");
        clearInterval(interval);
    })
);

const initializer = () => {
    result.innerText = "";
    winCount = 0;
    let cardValues = generateRandom();
    console.log(cardValues);
    matrixGenerator(cardValues);
};
