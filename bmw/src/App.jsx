import React from 'react'
import { Navbar } from './components/Nav/navbar'
import { Block2 } from './components/Nav/block2'
import { Get } from './components/Nav/block3'
import { Block4 } from './components/Nav/block4'
import { Saparate } from './components/Nav/saparate'
import { Block5 } from './components/Nav/block5'
import { Block6 } from './components/Nav/block6'
import {Block7} from './components/Nav/block7'
const App = () => {
  return (
    <div className='min-h-screen w-full  scrollbar-thin scrollbar-thumb-indigo-600 overflox-x-hidden'>
      <Navbar />
      <Block2 />
      <Get />
      <Saparate />
      <Block4 />
      <Saparate />
      <Block5 />
      <Block6/>
      <Block7/>

    </div>
  )
}

export default App
