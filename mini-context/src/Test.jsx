import { useState } from "react"
import userContextPorvider from "./Context/userContextProvider";
import userContext from "./Context/userContext";


export default function Test(){
    const[count,setCount]=useState(0);
    const increment = ()=>(setCount(count + 1));
    return (
         <>
              <div className="bg-orange-800 text-white text-2xl text-center m-2 p-2">
             <h3>Prop Drilling</h3>
             <p>Count:{count}</p>
             <Parent increment={increment} count = {count} />
         </div>
         </>

                     // OR

        //   <userContext.Provider >
        //       <div className="bg-orange-800 text-white text-2xl text-center m-2 p-2">
        //      <h3>Prop Drilling</h3>
        //      <p>Count:{count}</p>
        //      <Parent increment={increment} count = {count} />
        //  </div>
        //  </userContext.Provider>
       
    )
}
function Parent({increment, count}){
    return(
        <div className="border-2 border-blue-600 text-center">
            <h2 className="bg-amber-500 text-blue-600 text-2xl">This is parent component</h2>
       <ChildA count={count} increment={increment} />
        </div>
    )
}
function ChildA({ count, increment }) {
  return (
    <div style={{ border: "1px dashed #aaa", padding: 10 }}>
      <h3>ChildA</h3>
      <ChildB count={count} increment={increment} />
    </div>
  );
}

function ChildB({ count, increment }) {
  return (
    <div style={{ border: "1px dotted #bbb", padding: 10 }}>
      <h4>ChildB</h4>
      <DeepButton count={count} increment={increment} />
    </div>
  );
}

function DeepButton({ count, increment }) {
  console.log("DeepButton render");
  return (
    <div>
      <p>Count in DeepButton: {count}</p>
      <button onClick={increment}>Increment (prop drilling)</button>
    </div>
  );
}
