// export default function TodoList() {
//   return (
//     <>
//     <h1>To Do List</h1>
//     <ul>
//       <Todo isDeleted={true} isCompleted={true} text="Learn HTML" />
//       <Todo isDeleted={false} isCompleted={false} text="Learn CSS" />
//       <Todo isDeleted={false} isCompleted={false} text="Learn JavaScript" />
//     </ul>
//     </>
    
//   );
// }





import Todo from "./Todo.jsx";
import Siswa from "./AbsenSiswa.jsx";
import AbsenMakan from "./AbsenMakan.jsx";

// export default function TodoList() {
//   const data = [
//     { text: "Learn HTML", isCompleted: true, isDeleted: false },
//     { text: "Learn CSS", isCompleted: true, isDeleted: false },
//     { text: "Learn JavaScript", isCompleted: true, isDeleted: false },
//     { text: "Learn ReactJS", isCompleted: true, isDeleted: false },
//   ];

//   const dsiswa = [
//     { namaSiswa: "Rifky", isAbsen: true },
//     { namaSiswa: "Ipuy", isAbsen: false },
//     { namaSiswa: "Garuda", isAbsen: false },
//   ];

//   const jadwalMakan = [
//     {nama:"sarapan", isMakan : true},
//     {nama:"Makan Siang ", isMakan : false},
//     {nama:"Makan Malam", isMakan : false}
//   ]

//   const todos = data.map((todo, index) => (
//     <Todo key={index} {...todo} />
//   ));

//   const absen = dsiswa.map((siswa, index) => (
//     <Siswa key={index} {...siswa} />
//   ));


//   const makan = jadwalMakan.map((yukMakan) => <AbsenMakan {...yukMakan} />)
//   return (
//     <>
//       <h1>To Do List</h1>
//       <ul>{todos}</ul>

//       <h1>Absen Siswa</h1>
//       <ul>{absen}</ul>
//     </>
//   );
// }



//Component Key

import Todo from "./Todo.jsx";

export default function TodoList() {
  const data = [
    {
      id: 0,
      text: "Learn HTML",
      isCompleted: true,
    },
    {
      id: 1,
      text: "Learn CSS",
      isCompleted: true,
    },
    {
      id: 2,
      text: "Learn JavaScript",
      isCompleted: true,
    },
    {
      id: 3,
      text: "Learn ReactJS",
      isCompleted: false,
    },
  ];

  return (
    <ul>
      {data.map((todo) => (
        <Todo key={todo.id} {...todo} />
      ))}
    </ul>
  );
}





