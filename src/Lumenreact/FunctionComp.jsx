import React from 'react'
function FunctionComp(){
    const [ctr,setCtr]=React.useState(0);
    return(
        <>
        <h2>the Value of ctr is:{ctr}</h2>
        <button onClick={()=>setCtr(ctr+1)}>Increment</button>
        <button onClick={()=>setCtr(ctr-1)}>Decrement</button>
        <button onClick={()=>setCtr(0)}>Reset</button>
</>

    )
}
export default FunctionComp