import React, { useState } from 'react'
import FacialExpression from "./components/FacialExpression"
import Songs from './components/Songs'

const App = () => {

  const [songs, setSongs] = useState([]);

  return (
    <>
      <FacialExpression setSongs={setSongs} />
      <Songs songs={songs} /> 
    </>
  )
}

export default App