import React, { useState, useEffect } from "react";

function Tlist({ tasks, task, settasks }) {
  const [showedit, setshowedit] = useState(false);
  const [editval, seteditval] = useState(task.val);
  const handleedit = (taskid) => {
    // const narr = tasks.filter((x) => x.id != taskid);
    // settasks([...narr, { val: editval, id: taskid }]);
    const narr = tasks.map(({ val, id }) => {
      if (id != taskid) return { val, id };
      else {
        return {
          id,
          val: editval,
        };
      }
    });
    settasks(narr);
    setshowedit(false);
  };
  const handledelete = (taskid) => {
    const narr = tasks.filter((x) => x.id != taskid);
    // const narr=tasks.map((x)=>{
    //   if(x.id!=taskid)
    //   return x;
    // })
    /*map returns an array of same length so its causing an issue here if we use it for deletion
     */
    settasks(narr);
  };
  return (
    <div>
      {showedit && (
        <input
          type="text"
          id="ftask"
          placeholder="edit the task"
          value={editval}
          onChange={(e) => seteditval(e.target.value)}
        />
      )}
      {editval.trim().length > 0 && showedit && (
        <button onClick={() => handleedit(task.id)}>Save edits</button>
      )}
      {showedit && (
        <button onClick={() => setshowedit(false)}>Cancel edit</button>
      )}
      {!showedit && 
        <>
          <input type="checkbox" id={task.id} />
          <span>{task.val}</span>
          <label htmlFor={task.id}></label>
        </>
      }
      {!showedit && (
        <button
          onClick={() => {
            seteditval(task.val);
            setshowedit(true);
          }}
        >
          edit
        </button>
      )}
      <button
        onClick={() => {
          handledelete(task.id);
        }}
      >
        delete
      </button>
    </div>
  );
}

export default Tlist;
