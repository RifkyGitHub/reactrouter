import { useState } from "react";
import { useImmer } from "use-immer";

export default function Task() {
    const [item, setItem] = useState('');
    const [items, setItems] = useImmer([]);

    function handleChange(e) {
        setItem(e.target.value);
    }

    function handleClick(e) {
        e.preventDefault();
        setItems((items) => {
            items.push(item);
        });
        setItem('');
    }

    return (
        <div>
            <h1>Create Task</h1>
            <form action="">
                <input value={item} onChange={handleChange} />
                <button onClick={handleClick}>Add</button>
            </form>
            <h1>List Tasks</h1>
            <ul>
                {items.map((item, index) => 
                    <li key={index}>{item}</li>)
                }
            </ul>
        </div>
    )
}

// import React from 'react';
// import { useImmer } from 'use-immer';

// Pastikan kamu memiliki komponen TaskForm dan TaskList
// Jika belum, saya buatkan versi sederhananya di bawah

// export default function Task() {
//   const [items, setItems] = useImmer([]);

//   function handleSubmit(item) {
//     setItems(draft => {
//       draft.push(item);
//     });
//   }

//   return (
//     <div>
//       <TaskForm onSubmit={handleSubmit} />
//       <TaskList items={items} />
//     </div>
//   );
// }

// // Komponen Pendukung (Contoh)
// function TaskForm({ onSubmit }) {
//   const [text, setText] = React.useState('');

//   const handleAdd = () => {
//     if (text.trim()) {
//       onSubmit(text);
//       setText('');
//     }
//   };

//   return (
//     <div style={{ marginBottom: '10px' }}>
//       <input 
//         value={text} 
//         onChange={(e) => setText(e.target.value)} 
//         placeholder="Tambah tugas baru..." 
//       />
//       <button onClick={handleAdd}>Tambah</button>
//     </div>
//   );
// }

// function TaskList({ items }) {
//   return (
//     <ul>
//       {items.map((item, index) => (
//         <li key={index}>{item}</li>
//       ))}
//     </ul>
//   );
// }