import { useState } from "react";
import "./App.css";
import Tlist from "./Components/Tlist";

function App() {
  const [tasks, settasks] = useState([]);
  const [val, setval] = useState("");
  const [showinput, setshowinput] = useState(false);
  const addtask = () => {
    settasks([...tasks, {val:val,id:Date.now()}]) ;
     setval("");
    setshowinput(false);
  };
  return (
    <>
      {showinput && (
        <>
          <input
            type="text"
            id="ftask"
            placeholder="enter the task"
            value={val}
            onChange={(e) => setval(e.target.value)}
          />       
          {val.trim().length!==0 && <button onClick={addtask}>Save</button>}
        </>
      )}

      <div className="div1">
        <div className="container">
          {tasks.map((x,id) => (
            <Tlist key={x.id} tasks={tasks} task={x} settasks={settasks}/>
          ))}
        </div>
        <button className="but" id="addtask" onClick={() => setshowinput(true)}>
          Add task
        </button>
      </div>
    </>
  );
}

export default App;

{
  /*   
           rule of thumb react rerenders when
           state changes,prop changes,context changes,parent component rerenders
            here add task has a sideeffect that's why donot call immediately 
           {showinput && addtask()} 
           this is problematic react sees the addtask change state rerenders and then again sees this conditional to be true so infinite loop here  
         */
}

{
  /* 
         onclick={setshowinput(true)} 
         Component renders.
        setshowinput(true) executes immediately during render.
        State changes.
        React rerenders.
        Again executes setshowinput(true) during render.
        State changes again (or React bails out if same value), but generally this pattern leads to:
        
        "Too many re-renders. React limits the number of renders to prevent an infinite loop."
         onclick{()=>setshowinput(true)} 
         it calls the function only when clicked    


         onclick={fn()} 
         onclick={fn} 
         onclick={()=>{}} 

          all these 3 are different 
       */
}
{ 
  /* 
     date.now() is batched by react so react now does is key is allotted by react batch
     hence we need to get rid of ts
  */ 
}