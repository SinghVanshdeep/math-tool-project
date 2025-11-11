import { useState } from "react";
import Nav from "./Nav";

function Prime() {
  const [result, setResult] = useState("");
  const [inputNum, setInputNum] = useState("");

  function handleOnClick() {
    let num = parseInt(inputNum);
    let isPrime = true;

    if (num <= 1) {
      setResult("Number must be greater than 1");
      return;
    } else if (num == 2) isPrime = true;
    else {
      for (let i = 2; i < num; i++) {
        if (num % i == 0) {
          isPrime = false;
          break;
        }
      }
    }

    isPrime
      ? setResult(`✔️ ${num} is Prime Number`)
      : setResult(`❌ ${num} is not a Prime Number`);
  }

  return (
    <div id="main">
      <div id="container">
        <Nav />
        <p className="h2 libertinus-mono-regular">Prime Checker</p>
        <p className="info-text libertinus-mono-regular">
          Please use the input below to check if a number of your choice is
          Prime.
        </p>
        <div className="input-container mt-4">
          <label>Please Enter Number Here: </label>
          <input
            className="user-input"
            onChange={(e) => setInputNum(e.target.value)}
          />
        </div>
        <button
          className="btn btn btn-outline-dark my-4"
          onClick={handleOnClick}
        >
          Check!
        </button>
        {result.length > 0 && (
          <p id="prime-answer" className="h1 libertinus-mono-regular">
            {result}
          </p>
        )}
      </div>
    </div>
  );
}

export default Prime;
