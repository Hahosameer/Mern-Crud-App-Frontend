import React from 'react'

const Navbar = () => {
  return (
   <div className='w-full flex items-center justify-between h-14 bg-gray-200 shadow px-4 sm:px-6'>

    {/* LOGO */}
    <div className='flex items-center'>
        <h1 className='font-bold text-zinc-800 text-lg'>LOGO</h1>
    </div>

    {/* MENU (DESKTOP) */}
    <div className='hidden md:flex'>
        <ul className='flex gap-6 text-zinc-800 font-medium'>
            <li className='cursor-pointer hover:text-blue-500'>HOME</li>
            <li className='cursor-pointer hover:text-blue-500'>ABOUT</li>
            <li className='cursor-pointer hover:text-blue-500'>CONTACT</li>
        </ul>
    </div>

    {/* MOBILE MENU ICON (simple) */}
    <div className='md:hidden text-2xl cursor-pointer'>
        ☰
    </div>

</div>
  )
}

export default Navbar