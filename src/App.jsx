import React from 'react'
import NavBar from './Components/NavBar'
import NewsBoard from './Components/NewsBoard'

const App = () => {
  const [category, setCategory] = React.useState('general');
  return (
    <div>
      <NavBar setCategory={setCategory}/>
      <NewsBoard category={category}/>
    </div>
  )
}

export default App
