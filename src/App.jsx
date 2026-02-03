import React from 'react'
import './App.css'
import { RouterProvider } from 'react-router-dom';
import { router } from './components/Route';
import Snowfall from 'react-snowfall';


function App() {
  
  return (
    <>
     <RouterProvider router={router}/>
     <Snowfall color='black' snowflakeCount={200}
     />
    </>
  )
}

export default App;
