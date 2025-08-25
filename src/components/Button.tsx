import type { ReactNode } from "react";

interface IProp {
    children: ReactNode;
}
function Button({ children }: IProp) {
    return (
        <button className='bg-[#2440d3] px-4 py-2 rounded-md font-semibold'>
            {children}
        </button>
    )
}

export default Button