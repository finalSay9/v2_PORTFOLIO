import {useState}  from 'react'

export default function Header() {
    const[open, setOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 w-full bg-transparent z-50">
            <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-center relative">
        
                {/* Logo / Name - Positioned Absolute Left */}
                <h1 className="absolute left-6 text-2xl font-bold text-black">
                    Querro
                </h1>

                {/* Desktop Nav - Centered */}
                <nav className="hidden md:flex gap-8 text-black font-medium">
                    <a href="#home" className="hover:text-blue-600 transition">Home</a>
                    <a href="#about" className="hover:text-blue-600 transition">About</a>
                    <a href="#skills" className="hover:text-blue-600 transition">Skills</a>
                    <a href="#contact" className="hover:text-blue-600 transition">Contact</a>
                </nav>

                {/* Mobile Menu Button - Positioned Absolute Right */}
                <button
                    className="absolute right-6 md:hidden text-gray-700 text-2xl"
                    onClick={() => setOpen(!open)}
                >
                    {open ? "✖" : "☰"}
                </button>
            </div>

            {/* Mobile Menu Panel */}
            {open && (
                <nav className="md:hidden bg-white border-t p-4 flex flex-col gap-4 text-gray-700 font-medium">
                    <a href="#home" onClick={() => setOpen(false)} className="hover:text-blue-600">Home</a>
                    <a href="#about" onClick={() => setOpen(false)} className="hover:text-blue-600">About</a>
                    <a href="#skills" onClick={() => setOpen(false)} className="hover:text-blue-600">Skills</a>
                    <a href="#contact" onClick={() => setOpen(false)} className="hover:text-blue-600">Contact</a>
                </nav>
            )}
        </header>
    )
}