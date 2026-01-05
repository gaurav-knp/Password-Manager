import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-blue-950 flex justify-around items-center px-4 h-14'>
        <div className="logo font-bold text-white text-2xl"><i className="fa-solid fa-key mx-1"></i>PassOP</div>
        <a href="https://github.com/gaurav-knp" target='_blank' className='text-white border border-[3px] border-white p-2 rounded-2xl hover:cursor'><i className="fa-brands fa-github mx-2"></i>GitHub</a>
        {/* <ul>
            <li className='flex gap-4 text-white'>
                <a className='hover:font-bold' href="">Home</a>
                <a className='hover:font-bold' href="">About</a>
                <a className='hover:font-bold' href="">Contact</a>
            </li>
        </ul> */}
    </nav>
  )
}

export default Navbar