import React, { useState, useEffect } from 'react'


const images = [
'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop',
'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop',
'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop'
]


export default function Hero(){
const [index, setIndex] = useState(0)


useEffect(()=>{
const id = setInterval(()=> setIndex(i=> (i+1) % images.length), 5000)
return ()=> clearInterval(id)
},[])


return (
<section id="hero" className="relative w-full min-h-screen overflow-hidden">
{images.map((src,i)=> (
<div key={i} style={{ backgroundImage: `url(${src})` }} className={`absolute inset-0 bg-center bg-cover hero-slide-transition ${i===index ? 'opacity-100' : 'opacity-0'}`}></div>
))}


<div className="absolute inset-0 bg-black bg-opacity-50"></div>


<div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-white text-center px-4">
<h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-4">A Legacy of Flavor</h1>
<p className="mt-4 text-lg md:text-xl max-w-3xl">Discover a dining experience where culinary art meets timeless tradition. Welcome to Kuber Classic</p>
<a href="#reservation" className="mt-8 bg-accent-maroon text-white px-6 py-3 rounded-md shadow">Reserve Your Table</a>
</div>


<a href="#story" className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white">
<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
</a>
</section>
)
}