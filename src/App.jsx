import {useState} from 'react'

const App = () => {
  const [input,setInput]=useState("")
    const [show,setShow]=useState("")
    const [isEditing,setIsEditing]=useState(false)

    const handleAdd=()=>{
      setShow(input)
      setInput("")
    }
    const handleDelete=()=>{
        setShow("")
    }
    const handleEdit=()=>{
          setInput(show);
          setIsEditing(true)
    }
    const handleUpdate=()=>{
        setShow(input)
        setInput("")
        setIsEditing(false)
    }
  return (
    <>
     <input value={input} onChange={(e)=>setInput(e.target.value)} style={{background:"pink", padding:"20px"}}/>
     <br/><br/>
     

      {isEditing?(
        <button onClick={handleUpdate}>
          update
        </button>
      ):(
        <button onClick={handleAdd}>
          add
        </button>
      )

    }
     {show&&(
      <div style={{ width: "160px", background: "pink", padding: "20px" }}>
         <p>{show}</p>

         <button onClick={handleEdit}>edit</button>
         <button onClick={handleDelete}>delete</button>
     </div>
     )}
    </>
    )
}

export default App