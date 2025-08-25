import Button from "./Button"
import Logo from "./Logo"

function Navbar() {
    return (
        <nav className="text-white font-manrope flex justify-between items-center py-2 px-2 fixed top-0 left-0 w-full bg-black/40 backdrop-blur-[8px] z-50">
            <Logo />
            <div className="flex gap-x-4 ">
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

            <Button>
                Book a Demo
            </Button>
        </nav>
    )
}

export default Navbar