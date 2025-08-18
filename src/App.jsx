import { useEffect, useState } from 'react'
import Quiz from './Components/Quiz/Quiz'

function App() {

  // useEffect(()=>{
  //   getQuestions()
  // } , [])


  // async function getQuestions(){
  //   try {
  //     const data = await fetch('https://the-trivia-api.com/v2/questions')
  //   const response = await data.json()
  //   console.log(response);
  //   setQuestion(response.question)
  //   } catch (error) {
  //     console.log(error);
  //     setError(true)
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  return (
    <>
      <Quiz/>
      
    </>
  )
}

export default App
