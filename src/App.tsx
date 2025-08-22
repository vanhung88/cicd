import { useState, useEffect, useRef } from "react"
import { useDebounce } from "./useDebounce"

function App() {
  const commentsOriginal = useRef([])
  const [comments, setComments] = useState([])
  const [text, setText] = useState('')
  const debounceSearch= useDebounce(text,1000)


  useEffect(() => {
     fetch('https://jsonplaceholder.typicode.com/comments')
     .then(res=> res.json())
     .then(data => {
      setComments(data)
      commentsOriginal.current = data;
     })
  },[])

  useEffect(()=>{
    const filteredComments = commentsOriginal.current.filter(comments=> comments.name.toLowerCase().includes(text.toLowerCase()))
    setComments(filteredComments)
  },[debounceSearch])


const debounce = (func,delay) => {
  let timeoutId;
  return (...agrs)=>{
  if (timeoutId) {
      clearTimeout(timeoutId)
    }
    timeoutId = setTimeout(() => {
      func(...agrs)
    },delay)
  }
}

const throttle = (func, delay) => {
  const lastCall = 0;
  return (...args)=>{
    if(Date.now() - lastCall >= delay){
      func(...args)
      lastCall = Date.now();
    }
  }
}

  const handleSearchComment = (event)=>{
      const searchText = event.target.value;
      const filteredComments = commentsOriginal.current.filter(comments=> comments.name.toLowerCase().includes(searchText.toLowerCase()))
      setComments(filteredComments)
  }

  return (
    <div className="App">
      <input type="text" placeholder="Search comments HOOK" style={{marginBottom:'10px'}} onChange={(e)=>setText(e.target.value)}/>
      
      ádasd
      <input type="text" placeholder="Search comments" style={{marginBottom:'10px'}} onChange={debounce(handleSearchComment,1000)} />
        {
          comments.map((comment) => (
            <div key={comment}>
              {comment.name}
              hung
            </div>
          ))
        }
    </div>
  )
}

export default App
