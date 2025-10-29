import React from 'react'

export const Navbar = () => {
    const navItems = [
        {name: "Home", href: "#" },
        {name: "Works", href: "#" },
        {name: "About", href: "#" }
    ];

  return (
    <nav class="w-full bg-white shadow-md fixed top-0 left-0 z-50">
        <div class="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
            <div class="text-2xl font-bold text-blue-600 cursor-pointer">LOGO</div>

            <div class="hidden md:flex items-center space-x-8">
                {navItems.map((item) => (
                    <a
                    key={item.name}
                    href={item.href}
                    class="text-blue-600 hover:text-blue-400 transition-colors duration-300"
                    >
                        {item.name}
                    </a>
                ))}
            </div>

            <div>
                <a href="#" class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors suration-300">
                    Contact Us
                </a>
            </div>
        </div>
    </nav>
  )
}