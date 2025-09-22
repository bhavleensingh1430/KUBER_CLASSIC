import React, { useState, useEffect } from 'react'


export default function Header(){
const [open, setOpen] = useState(false)
const [scrolled, setScrolled] = useState(false)


useEffect(()=>{
const onScroll = ()=> setScrolled(window.scrollY > 50)
window.addEventListener('scroll', onScroll)
return ()=> window.removeEventListener('scroll', onScroll)
},[])


return (
<header className={`fixed left-0 right-0 top-0 z-50 transition-shadow ${scrolled ? 'bg-white shadow' : ''}`}>
<div className="container mx-auto px-6 py-4 flex justify-between items-center">
<div className="text-2xl font-serif font-bold text-primary-gold">Kuber Classic</div>
<nav className="hidden md:flex space-x-8 items-center">
<a href="#hero" className="text-gray-600 hover:text-primary-gold">Home</a>
<a href="#story" className="text-gray-600 hover:text-primary-gold">Our Story</a>
<a href="#quote" className="text-gray-600 hover:text-primary-gold">Event Quote</a>
<a href="#offers" className="text-gray-600 hover:text-primary-gold">Offers</a>
<a href="#gallery" className="text-gray-600 hover:text-primary-gold">Gallery</a>
<a href="#contact" className="text-gray-600 hover:text-primary-gold">Contact</a>
</nav>


<a href="#reservation" className="hidden md:inline-block bg-primary-gold text-white px-4 py-2 rounded-md font-medium">Book a Table</a>


<button onClick={()=>setOpen(v=>!v)} className="md:hidden text-primary-gold">
<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"/></svg>
</button>
</div>


{/* mobile menu */}
{open && (
<div className="md:hidden bg-white px-6 pb-4">
<a href="#hero" className="block py-2 text-gray-600 hover:text-primary-gold">Home</a>
<a href="#story" className="block py-2 text-gray-600 hover:text-primary-gold">Our Story</a>
<a href="#quote" className="block py-2 text-gray-600 hover:text-primary-gold">Event Quote</a>
<a href="#offers" className="block py-2 text-gray-600 hover:text-primary-gold">Offers</a>
<a href="#gallery" className="block py-2 text-gray-600 hover:text-primary-gold">Gallery</a>
<a href="#contact" className="block py-2 text-gray-600 hover:text-primary-gold">Contact</a>
<a href="#reservation" className="block mt-2 bg-primary-gold text-white text-center py-2 rounded">Book a Table</a>
</div>
)}
</header>
)
}