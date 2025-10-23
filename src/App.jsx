import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [expression, setExpression] = useState("0");

  const handleOne = () => {
    setExpression("Being On Time");
  };

  const handleTwo = () => {
    setExpression("Making An Effort");
  };

  const handleThree = () => {
    setExpression("Being High Energy");
  };

  const handleFour = () => {
    setExpression("Having A Positive Attitude");
  };

    const handleFive = () => {
    setExpression("Being Passionate");
  };

  const handleSix = () => {
    setExpression("Using Good Body Language");
  };

  const handleSeven = () => {
    setExpression("Being Coachable");
  };

  const handleEight = () => {
    setExpression("Doing A Little Extra");
  };

  const handleNine = () => {
    setExpression("Being Prepared");
  };

  const handleZero = () => {
    setExpression("Having A Strong Work Ethic");
  };

  const handleName = () => {
    setExpression("GEROMIN ROSHAN MANESE");
  };


  const handleSubj = () => {
    setExpression("C-PCIT9");
  };

  return (
    <div>
      {/* Title outside calculator */}
      <h1 className="title">Geromin Roshan Manese - IT3B</h1>

      {/* Calculator box */}
      <div className="container">
        <div className="display">
          <div className="screen">{expression}</div>
        </div>

        <div className="keypad">
          {/* First row */}
          <button className="button" onClick={() => handleSeven("7")}>7</button>
          <button className="button" onClick={() => handleEight("8")}>8</button>
          <button className="button" onClick={() => handleNine("9")}>9</button>

          {/* Second row */}
          <button className="button" onClick={() => handleFour("4")}>4</button>
          <button className="button" onClick={() => handleFive("5")}>5</button>
          <button className="button" onClick={() => handleSix("6")}>6</button>

          {/* Third row */}
          <button className="button" onClick={() => handleOne("1")}>1</button>
          <button className="button" onClick={() => handleTwo("2")}>2</button>
          <button className="button" onClick={() => handleThree("3")}>3</button>

          {/* Fourth row */}
          <button className="button" onClick={() => handleZero("0")}>0</button>

          {/* Name button */}
          <button className="button name-button" onClick={handleName}>
            NAME
          </button>
          <button className="button name-button" onClick={handleSubj}>
            SUBJ
          </button>
        </div>
      </div>
    </div>
  );
}

