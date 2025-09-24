import { Suspense } from 'react'
import './App.css'
import Botttles from './components/bottols/Botttles'

const bottlesPromise =fetch('./bottols.json')
.then(res => res.json())

function App() {

  return (
    <>
      <h1>Buy Awesome water Bottle</h1>
      <Suspense fallback={<h3>Bottles are loading...</h3>}>
        <Botttles bottlesPromise={bottlesPromise}></Botttles>
      </Suspense>
    </>
  )
}

export default App
