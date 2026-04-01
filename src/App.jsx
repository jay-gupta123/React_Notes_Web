import { useState } from "react";
const App = () => {
  const [title, settitle] = useState('');
  const [detail, setdetail] = useState('');
  const [Task, setTask] = useState([]);
  const SubmitHandler = (e) => {
    e.preventDefault();

    // 1st method to add data in array
    // const CopyTask=[...Task];
    // CopyTask.push({title,detail});
    // setTask(CopyTask);

    // 2nd method to add data in array
    setTask([...Task, {title, detail}]);
    
    
    settitle(""); 
    setdetail("");
  };
  /**
   * Deletes a task from the task list at the specified index.
   * 
   * @function DeleteTask
   * @param {number} idx - The index of the task to be deleted from the Task array
   * @description
   * - Creates a shallow copy of the current Task array using spread operator
   * - Removes the element at the specified index using splice()
   * - Updates the Task state with the modified array (without the deleted task)
   * @example
   * DeleteTask(0); // Removes the first task from the list
   */
   const DeleteTask=(idx)=>{

      const CopyTask=[...Task];
      CopyTask.splice(idx,1);
      setTask(CopyTask);

    }



  return (
    <div className='h-screen lg:flex bg-black text-white '>
      <form 
        onSubmit={SubmitHandler} 
        className='flex gap-4 lg:w-1/2 flex-col  items-start  p-10'
      >
        <h1 className="text-5xl "><center>TO-Do List</center></h1>
        
        {/*phela wala input*/}
          <input
            type="text"
            placeholder='Enter Notes Heading'
            className='px-5 w-full py-2 border-2 rounded font-medium'
            value={title}
            onChange={(e)=>{
              settitle(e.target.value)
            }}
          />

          {/*Detail Input*/}
          <textarea
            placeholder='Write Details'
            className='px-5 font-medium w-full h-32 py-2 border-2 rounded'
            value={detail}
            onChange={(e)=>{
              setdetail(e.target.value);
            }}
          />

          <button className='bg-white w-full text-black px-5 py-2 rounded active:bg-gray-300'>
            Add Note
          </button>
        

        {/* <img
          className='h-52 w-1/4 font-medium transform scale-x-[-1]' 
          src="https://cdn.pixabay.com/photo/2025/03/24/19/25/writing-9491255_1280.png"
        /> */}
      </form>
      <div className=" lg:w-1/2 flex-wrap p-10  lg:border-l-2">
      <h1 className="text-5xl font-bold ">Recent Task</h1>
       <div className="flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto">
  {Task.map(function (elem, idx) {
    return (
      <div key={idx} className="relative h-52 w-44 text-black p-5 flex flex-col justify-between rounded-xl wrap-break-word bg-cover bg-[url('https://cdn.pixabay.com/photo/2013/07/12/18/30/jot-153411_1280.png')]">
        <div>
           <h1 className=" text-xl leading-tight font-bold ">{elem.title}</h1>
        <p className="mt-4 leading-tight font-medium text-sm wrap-break-word ">{elem.detail}</p>
        </div>
        <button className="cursor-pointer bg-red-500 rounded-full active:scale-95" onClick={()=>{
          DeleteTask(idx);
        }}>Delete</button>
       
      </div>
    );
  })}
</div>

      </div>
    </div>

  );
};

export default App;
