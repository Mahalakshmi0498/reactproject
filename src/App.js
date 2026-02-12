// class component
// import React from "react";
// class Welcome extends React.Component{
//   render(){
//   return <h1>Hi baby</h1>;
// }}
// export default Welcome;

// // Function component
// function Message(){
//   return<h1>Hi baby</h1>;
// };
// export default Message;

// import Hello from "./Hello"
// function app(){
//   return<div>
//     <Hello name="Mahalakshmi"/> 
//   </div>
// }
// export default app;



// import { add } from "./add";   // ✅ correct import

// function App() {
//   return (
//     <div>
//       <h2>Sum: {add(15, 10)}</h2>
//     </div>
//   );
// }

// export default App;





//STATE



// import { useState } from "react";
// function App() {
//     const [name, setName] = useState("Maha");
//     return <h2>Hello {name}</h2>;
// }
// export default App;


// function App() {
//   const fruits = ["Apple", "Banana", "Mango"];

//   return (
//     <div>
//       <h2>Fruit List</h2>
//       <ul>
//         {fruits.map((fruit, index) => (
//           <li key={index}>{fruit}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;




// function App(){
//     return<h1>All is good</h1>;
// }
// export default App;


// function App() {
//     const fruits = ["mango", "guava", "orange", "banana"]
//     return(
//     <div>
//         <h2>fruits list</h2>
//         <ul>
//             {fruits.map((fruits, index) => (<li key={index}> {fruits}</li>))}
//         </ul>
//     </div>);
// }
// export default App;


// import "./App.css";
// import { useState } from "react";
// function App() {
//     const [active, setActive] = useState(false);
//     return (
//         <div>
//             <button className={active?"btn active":"btn"}
//             onClick={()=>setActive(!active)}>
//                 Click Me
//             </button>
//         </div>
//     );

// }
// export default App;

import "./App.css";
function App(){
    return(<div className="box"></div>)
}
export default App;


// import "./App.css"
// function App() {
//     function handleEnter(e) {
//         e.target.style.backgroundColor = "red"
//     }
//     function handleLeave(e) {
//         e.target.style.backgroundColor = "gray"
//     }

//     return(
//         <div className="box"
//         onMouseEnter={handleEnter}
//         onMouseLeave={handleLeave}>hover me</div>
//     )
// }
// export default App;


