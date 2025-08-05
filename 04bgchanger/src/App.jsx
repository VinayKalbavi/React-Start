import { useState } from "react"

function App() {
  const [color, setColor] = useState("blue")

  return (
    
     <div className="w-full h-screen duration-200" 
     style={{ backgroundColor: color }}
     >

      <div className="fixed flex flex-wrap jutify-center bottom-12 insert-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white rounded-3xl px-2 py-3">
          <button
          onClick={() => setColor("red")}
          className="ouline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor:"red"}}
          >Red</button>
          <button
          onClick={() => setColor("green")}
          className="ouline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor:"green"}}
          >Green</button>
          <button
          onClick={() => setColor("black")}
          className="ouline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor:"black"}}
          >Black</button>
          <button
          onClick={() => setColor("yellow")}
          className="ouline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor:"yellow"}}
          >Yellow</button>
          <button
          onClick={() => setColor("olive")}
          className="ouline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor:"olive"}}
          >Olive</button>
        </div>
      </div>

     </div>
    

  )
}

export default App
