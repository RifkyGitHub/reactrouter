import { useState } from "react";

export default function Counter() {
  let [counter, setCounter] = useState(0);

  return (
    <div>
      <button onClick={
        () => {
          // Pakai callback (prev) supaya state update berurutan +3
          setCounter(prevCounter => prevCounter + 1);
          setCounter(prevCounter => prevCounter + 1);
          setCounter(prevCounter => prevCounter + 1);
          
          // Console log di sini bakal tetep nilai lama karena asinkron
          console.log(counter);
        }
      }>
        Increment +3
      </button>

      <h1>Counter : {counter}</h1>
    </div>
  );
}