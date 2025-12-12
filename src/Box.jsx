import React from 'react'

function Box() {
  return (
    <div className=' h-[300px] bg-lime-400 grid lg:grid-cols-4 gap-4 p-4 sm:grid-cols-2'>
        <section className=' bg-pink-400'></section>
        <section className=' bg-pink-400'>obi</section>
        <section className=' bg-pink-400 sm:bg-blue-300 lg:bg-green-500'></section>
        <section className=' bg-pink-400'></section>
    </div>
  )
}

export default Box