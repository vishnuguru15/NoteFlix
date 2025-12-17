import { PlusIcon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'

const NavBar = () => {
  return (
    <header className='bg-base-300 border-b border-base-content/10'>
    <div className='mx-auto max-w-6xl p-4'>
      <div className='flex items-center justify-between'>
        <h1 className='text-3xl font-bold text-red-500 font-sans-serif tracking-tight'>NoteFlix</h1>
        <div className='flex items-center gap-4'>
            <Link to={"/create"}  className='btn bg-red-500 hover:bg-red-700 '>
            <PlusIcon className="size-5 text-white"/>
            <span className='text-white'>New Note</span>
            </Link>
        </div>
      </div>
    </div>
    </header>
  )
}

export default NavBar
