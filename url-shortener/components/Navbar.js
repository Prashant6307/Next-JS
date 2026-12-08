import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex h-16 justify-between items-center bg-purple-700 px-4'>
        <div className='text-white font-bold'>
            <Link href={"/"}>Bitlinks</Link>
        </div>
        <ul className='flex gap-4 text-white font-bold items-center'>
            <Link href="/"><li>Home</li></Link>
            <Link href="/about"><li>About</li></Link>
            <Link href="/contact"><li>Contact Us</li></Link>
            <Link href="/shorten"><li>Shorten</li></Link>

            <li className='flex gap-4'>
                <Link href="/shorten"><button className='bg-purple-500 rounded-md font-bold shadow-lg py-1 px-3'>Try Now</button></Link>
                <Link href="/github"><button className='bg-purple-500 rounded-md font-bold shadow-lg py-1 px-3'>Github</button></Link>
            </li>
        </ul>
    </nav>
  )
}

export default Navbar
