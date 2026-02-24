// export default function Todo({ text, isCompleted }) {
//   if (isCompleted) {
//     return (
//       <li>
//         <del>{text}</del>
//       </li>
//     );
//   } else {
//     return <li>{text}</li>;
//   }
// }


// export default function Todo ({text, isCompleted , isDeleted = false }) {
//     if (isDeleted) {
//         return null
//     } else {
//         return(
//             <li>
//                 {isCompleted ? <del>{text}</del> : text}
//             </li>
//         )
//     }
// }



//Logical AND
// export default function Todo({text , isCompleted , isDeleted = false }) {
//     if (isDeleted) {
//         return null
//     } else {
//         return (
//             <li>
//                 {text} {isCompleted && "✅"}
//             </li>
//         )
//     }
// }




//Component Key
export default function Todo({ text, isCompleted }) {
  return (
    <li>
      {text} {isCompleted ? "✅" : "❌"}
    </li>
  );
}

