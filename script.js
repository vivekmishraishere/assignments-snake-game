let board = document.querySelector('.board');

let blockHeight = 50;
let blockWidth = 50;

let colsBlocks = Math.floor(board.clientWidth/blockWidth);

let rowsBlocks = Math.floor(board.clientHeight/blockHeight);


// for(let i = 0; i<rowsBlocks*colsBlocks; i++){
//     let block = document.createElement('div');
//     block.classList.add('block');
//     board.appendChild(block);
// }

let blocks = [];
let snake = [{x:2, y:5}];

let intervalId = null;
let food = {x: Math.floor(Math.random()*rowsBlocks), y: Math.floor(Math.random()*colsBlocks)};


let direction = "down";


document.addEventListener("keydown", function(event){
    if(event.key === "ArrowUp"){
        direction = "up";
    } else if(event.key === "ArrowDown"){
      direction = "down";
     }else if(event.key === "ArrowLeft"){
         direction = "left";
     }else if (event.key === "ArrowRight"){
        direction = "right";
    }
    
    
})


for(let row = 0; row<rowsBlocks; row++){
    for(let col = 0; col<colsBlocks; col++){
        let block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        block.innerHTML = `${row}, ${col}`;
        blocks[`${row}-${col}`] = block;
        
    }
}

function render(){
    snake.forEach(function(segment){
       blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    })
}


//  intervalId = setInterval(function(){
//     let head = null;

//     if(direction === "left"){
//         head = {x: snake[0].x, y: snake[0].y - 1};
//     }

//    else if (direction === "right"){
//         head = {x: snake[0].x, y: snake[0].y + 1};
//     }

//     else if (direction === "up"){
//         head = {x: snake[0].x - 1, y: snake[0].y};
//     }

//     else if (direction === "down"){
//         head = {x: snake[0].x + 1, y: snake[0].y};
//     }

//     if(head.x <0 || head.x >= rowsBlocks || head.y <0 || head.y >= colsBlocks){
//         alert("Game Over");
//         clearInterval(intervalId);
//     }


//     snake.forEach(function(segment){
//        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
//     })




//     snake.unshift(head);
//     snake.pop();

//     render();
// },300)