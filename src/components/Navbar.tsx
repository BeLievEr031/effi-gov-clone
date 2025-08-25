import { Menu, X } from "lucide-react"
import Button from "./Button"
import Logo from "./Logo"
import { useState } from "react"

function Navbar() {
    const [open, setOpen] = useState(false)
    return (
        <nav className="text-white font-manrope md:flex justify-between items-center py-2 px-2 fixed top-0 left-0 w-full bg-black/40 backdrop-blur-[8px] z-50">
            <div className="md:flex w-full md:w-auto md:justify-between md:items-center">
                <Logo />
                <button onClick={() => setOpen(!open)} className="cursor-pointer md:hidden">
                    {!open ? <Menu /> : <X />}
                </button>
            </div>
            <div className="md:flex gap-x-4 hidden">
                <p className="font-semibold cursor-pointer text-lg 
                        bg-clip-text text-transparent 
                        bg-gradient-to-t from-white via-white to-white 
                        hover:from-slate-600 hover:via-slate-300 hover:to-white 
                        transition-all">
                    Home
                </p>
                <p className="font-semibold cursor-pointer text-lg 
                        bg-clip-text text-transparent 
                        bg-gradient-to-t from-white via-white to-white 
                        hover:from-slate-600 hover:via-slate-300 hover:to-white 
                        transition-all">
                    Try our call agent
                </p>

            </div>
            <Button className="hidden md:inline-block">
                Book a Demo
            </Button>

            {open && <div className="text-center w-full py-5">
                <div className="">
                    <p className="font-semibold cursor-pointer text-lg 
                        bg-clip-text text-transparent 
                        bg-gradient-to-t from-white via-white to-white 
                        hover:from-slate-600 hover:via-slate-300 hover:to-white 
                        transition-all">
                        Home
                    </p>
                    <p className="font-semibold cursor-pointer text-lg 
                        bg-clip-text text-transparent 
                        bg-gradient-to-t from-white via-white to-white 
                        hover:from-slate-600 hover:via-slate-300 hover:to-white 
                        transition-all">
                        Try our call agent
                    </p>

                    <Button className="mt-4 w-full">
                        Book a Demo
                    </Button>
                </div>
            </div>}
        </nav>
    )
}

export default Navbar