import { useState, useRef } from 'react';  // useRef gives direct access to DOM element like(document.getelementbyID)
import circle from '../Assets/circle.png';
import cross from '../Assets/cross.png';
import './tic-tac-toe.css';

const TicTacToe = () => {
    const [data, setData] = useState(Array(9).fill(""));
    const [count, setCount] = useState(0);
    const [lock, setLock] = useState(false);  // prevents further clicks after someone wins
    const titleRef = useRef(null);

    const clickGame = (e, num) => {
        if (lock || data[num] !== "") {
            return;
        }

        let newData = [...data];
        if (count % 2 === 0) {
            newData[num] = "x";
            
        } else {
            newData[num] = "o";
        }

        setData(newData);
        setCount(count + 1);
        checkWin(newData);  
    };

    const checkWin = (currentData) => {
        const wins = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], 
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]            
        ];

        for (let combination of wins) {
            const [a, b, c] = combination;
            if (currentData[a] && currentData[a] === currentData[b] && currentData[a] === currentData[c]) {
                won(currentData[a]);
                return;
            }
        }
    };

    const won = (winner) => {
        setLock(true);
        if (winner === "x") {
            titleRef.current.innerHTML = `Congratulations: <img src=${cross}> Won`;
        } else {
            titleRef.current.innerHTML = `Congratulations: <img src=${circle}> Won`;
        }
    };
    const resetGame = () => {
        setData(Array(9).fill(""));
        setCount(0);
        setLock(false);
        titleRef.current.innerHTML = `Tic-Tac-Toe Game`;
    };

    return (
        <div className="container">
            <h1 className="title" ref={titleRef}>Tic-Tac-Toe Game</h1>
            <div className="board">
                {data.map((value, index) => (
                    <div key={index} className="boxes" onClick={(e) => clickGame(e, index)}>
                        {value === "x" && <img src={cross} alt="x" />}
                        {value === "o" && <img src={circle} alt="o" />}
                    </div>
                ))}
            </div>
            <button className="reset" onClick={resetGame}>Reset</button>
        </div>
    );
};

export default TicTacToe