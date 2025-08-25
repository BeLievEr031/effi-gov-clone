import clsx from "clsx";
import type { ReactNode } from "react";
interface IProp {
    children: ReactNode;
    className?: string;
}
function Button({ children, className }: IProp) {
    return (
        <button className={
            clsx('bg-[#2440d3] px-5 py-3 rounded-md font-semibold', className)
        }>
            {children}
        </button>
    )
}

export default Button