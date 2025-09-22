import React from 'react'


export default function Story(){
return (
<section id="story" className="py-20 md:py-32 bg-white">
<div className="container mx-auto px-6">
<div className="grid md:grid-cols-2 gap-12 items-center">
<div>
<img src="https://images.unsplash.com/photo-1579027989536-b7b1f875659b?q=80&w=1966&auto=format&fit=crop" className="rounded-lg shadow-2xl" alt="Kuber Classic Interior" />
</div>
<div>
<h2 className="text-4xl md:text-5xl font-serif text-primary-gold mb-6">Our Story</h2>
<p className="text-lg text-gray-600 mb-4">Founded on a passion for authentic Indian cuisine, Kuber Classic is a family-owned restaurant dedicated to preserving the rich heritage of our culinary traditions. For over two decades, we have been serving our community in Firozpur with recipes passed down through generations.</p>
<p className="text-lg text-gray-600">Our philosophy is simple: use the freshest local ingredients, honor traditional cooking methods, and serve every dish with warmth and hospitality. We invite you to join our family and create lasting memories around the table.</p>
</div>
</div>
</div>
</section>
)
}