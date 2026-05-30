const rows = 3;
const columns = 3;
const swapSound = new Audio('swap.mp3')
swapSound.volume = 0.8;
const mistakeSound = new Audio('wrong.mp3')
mistakeSound.volume = 0.5
const themeSound = new Audio('Doraemon.mp3')
themeSound.volume = 0.5;

let startBtn = document.getElementById("musicBtn")
let currTile;
let otherTile;// for swap of empty tile or the one to be swapped with this tile

let turns = 0

let imageOder = ["4", "2", "8", "5", "1", "6", "7", "9", "3"];





window.onload = function () {
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {

            //( imgId = 0-0 , imgSrc = 1.jpg )
            let tile = document.createElement("img");
            tile.id = r.toString() + "-" + c.toString();// this is for image ka har ek ka id banega unique like ( 0-0,0-1,1-1) {row-col} and numbers ka value index of row column he
            tile.src = imageOder.shift() + ".jpg";


            // drag and drop functions

            tile.addEventListener("dragstart", dragStart);
            tile.addEventListener("dragover", dragOver);
            tile.addEventListener("dragenter", dragEnter);
            tile.addEventListener("dragleave", dragLeave);
            tile.addEventListener("drop", dragDrop);
            tile.addEventListener("dragend", dragEnd);

            document.getElementById("board").append(tile);
        }
    }
}

function dragStart() {
    currTile = this; // ye wo image hoga jisko ham drag karenge

}

function dragOver(e) {
    e.preventDefault();
}

function dragEnter(e) {
    e.preventDefault();
}

function dragLeave() {

}

function dragDrop() {
    otherTile = this;// wo img tile jaha ham clicked image ko drop karenge.
}

function dragEnd() {



    if (!otherTile.src.includes("3.jpg")) {
        mistakeSound.pause();
        mistakeSound.currentTime = 0;
        mistakeSound.play()
        return;
    }

    let currtileCordinate = currTile.id.split("-");// split id 0-0 -->> ["0", "0"] - ko remove karke waha se split karega here - use as indicator of where to split
    let r1 = parseInt(currtileCordinate[0]);
    let c1 = parseInt(currtileCordinate[1]);

    let othertileCordinate = otherTile.id.split("-");
    let r2 = parseInt(othertileCordinate[0]);
    let c2 = parseInt(othertileCordinate[1]);

    let moveRight = r1 == r2 && c2 == c1 + 1;
    let moveLeft = r1 == r2 && c2 == c1 - 1;

    let moveUp = c1 == c2 && r2 == r1 - 1;
    let moveDown = c1 == c2 && r2 == r1 + 1;

    let isAdjacent = moveRight || moveLeft || moveUp || moveDown;


    if (isAdjacent) {

        let currImg = currTile.src;
        let otherImg = otherTile.src;

        currTile.src = otherImg;
        otherTile.src = currImg;

        turns++

        document.getElementById("turns").innerHTML = turns;
        swapSound.pause();
        swapSound.currentTime = 0;
        swapSound.play();
    }
    else {
        mistakeSound.pause();
        mistakeSound.currentTime = 0;
        mistakeSound.play()
    }
}
startBtn.addEventListener('click' , () =>{
    themeSound.play();     
});