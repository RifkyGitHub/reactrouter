import { useState } from "react";
import Counter from "./Counterr.jsx";

export default function CounterApp() {
  const [show2, setShow2] = useState(true);

  function handleChange(e) {
    setShow2(e.target.checked);
  }

  return (
    <div>
      {/* Menggunakan 'key' yang berbeda memaksa React untuk 
          menghancurkan (reset) state saat berpindah kondisi.
      */}
      {show2 ? (
        <Counter key="1" name="2" />
      ) : (
        <Counter key="2" name="1" />
      )}

      <input 
        type="checkbox" 
        checked={show2} 
        onChange={handleChange} 
      /> 
      <span> Tampilkan Counter 2</span>
    </div>
  );
}