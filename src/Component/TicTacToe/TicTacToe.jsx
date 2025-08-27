import React, { useRef, useState } from 'react'
import './TicTacToe.css'
import circle_icon from '../Asset/circle.png'
import cross_icon from '../Asset/cross.png'

let data = ["", "", "", "", "", "", "", "", ""];

const TicTacToe = () => {

    let [count,setCount] = useState(0);
    let [lock,setLock] =  useState(false);
    let titleRef = useRef(null);
    let box1 = useRef(null);
    let box2 = useRef(null);    
    let box3 = useRef(null);
    let box4 = useRef(null);
    let box5 = useRef(null);
    let box6 = useRef(null);
    let box7 = useRef(null);    
    let box8 = useRef(null);
    let box9 = useRef(null);

    let box_array = [box1,box2,box3,box4,box5,box6,box7,box8,box9];

    const toggle = (e,num) => {
        if(lock){
            return 0;
        }
        if(count%2===0)
        {
            e.target.innerHTML = `<img src='${cross_icon}'>`;
            data[num] = 'X';
            setCount(++count);
        }
        else{
            e.target.innerHTML = `<img src='${circle_icon}'>`;
            data[num] = 'O';
            setCount(++count);
        }
        checkWinner();
    }

    const checkWinner = () => {
    // Rows
    if (data[0] === data[1] && data[1] === data[2] && data[0] !== "") {
        won(data[0]);
    } 
    else if (data[3] === data[4] && data[4] === data[5] && data[3] !== "") {
        won(data[3]);
    } 
    else if (data[6] === data[7] && data[7] === data[8] && data[6] !== "") {
        won(data[6]);
    }

    // Columns
    else if (data[0] === data[3] && data[3] === data[6] && data[0] !== "") {
        won(data[0]);
    } 
    else if (data[1] === data[4] && data[4] === data[7] && data[1] !== "") {
        won(data[1]);
    } 
    else if (data[2] === data[5] && data[5] === data[8] && data[2] !== "") {
        won(data[2]);
    }

    // Diagonals
    else if (data[0] === data[4] && data[4] === data[8] && data[0] !== "") {
        won(data[0]);
    } 
    else if (data[2] === data[4] && data[4] === data[6] && data[2] !== "") {
        won(data[2]);
    }
    }
    const won = (winner) => {
        setLock(true);
        if (winner === "X") {
            titleRef.current.innerHTML = `
            <span class="text-success fw-bold">🎉 Congratulations:</span> 
            <img src='${cross_icon}' alt="X" style="width:40px; height:40px; margin-left:8px;"> wins!
            `;
        } else {
            titleRef.current.innerHTML = `
            <span class="text-success fw-bold">🎉 Congratulations:</span> 
            <img src='${circle_icon}' alt="O" style="width:40px; height:40px; margin-left:8px;"> wins!
            `;
        }
};


    

    const reset = () => {
        setLock(false);
        data = ["", "", "", "", "", "", "", "", ""];
        titleRef.current.innerHTML = "Let's <span>Play</span>";
        box_array.map((e) => {
            e.current.innerHTML = "";
        })
    }
    return (
  <div className="container text-center mt-5">
    <h1 className="mb-4 fw-bold" ref={titleRef}>
      Let's <span>Play</span>
    </h1>

    {/* Game Board */}
    <div className="mx-auto" style={{ maxWidth: "360px" }}>
      <div className="row g-0">
        <div className="col-4 border d-flex align-items-center justify-content-center bg-primary boxes"
          ref={box1} onClick={(e) => toggle(e, 0)}></div>
        <div className="col-4 border d-flex align-items-center justify-content-center bg-primary boxes"
          ref={box2} onClick={(e) => toggle(e, 1)}></div>
        <div className="col-4 border d-flex align-items-center justify-content-center bg-primary boxes"
          ref={box3} onClick={(e) => toggle(e, 2)}></div>
      </div>
      <div className="row g-0">
        <div className="col-4 border d-flex align-items-center justify-content-center bg-primary boxes"
          ref={box4} onClick={(e) => toggle(e, 3)}></div>
        <div className="col-4 border d-flex align-items-center justify-content-center bg-primary boxes"
          ref={box5} onClick={(e) => toggle(e, 4)}></div>
        <div className="col-4 border d-flex align-items-center justify-content-center bg-primary boxes"
          ref={box6} onClick={(e) => toggle(e, 5)}></div>
      </div>
      <div className="row g-0">
        <div className="col-4 border d-flex align-items-center justify-content-center bg-primary boxes"
          ref={box7} onClick={(e) => toggle(e, 6)}></div>
        <div className="col-4 border d-flex align-items-center justify-content-center bg-primary boxes"
          ref={box8} onClick={(e) => toggle(e, 7)}></div>
        <div className="col-4 border d-flex align-items-center justify-content-center bg-primary boxes"
          ref={box9} onClick={(e) => toggle(e, 8)}></div>
      </div>
    </div>

    {/* Reset Button */}
    <button className="btn btn-outline-primary mt-4 px-4" onClick={() => reset()}>
      Reset
    </button>
  </div>
);

}

export default TicTacToe 