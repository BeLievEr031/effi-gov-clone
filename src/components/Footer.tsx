import Logo from "./Logo";

export default function Footer() {
    return (
        <footer className="px-4 md:px-16 py-10 grid grid-cols-2 font-manrope relative overflow-hidden">

            <div className="flex flex-col justify-between">
                <Logo />
                <p className="">All Rights Reserved.</p>
            </div>

            <div className="flex flex-col items-end gap-y-4">
                <div>
                    Privacy Policy
                </div>
                <div>
                    Contact Us
                </div>
                <div>
                    LinkedIn
                </div>
                <div>
                    Copyright © 2025.
                </div>
            </div>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[950px] h-[950px] bg-[#2440d3] rounded-full translate-y-[90%] blur-3xl">

            </div>
        </footer>
    )
}
