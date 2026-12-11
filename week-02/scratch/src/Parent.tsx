import { useState, type ReactNode } from "react"
import ShowsCount from "./ShowsCount";

export default function Parent({ children }: { children: ReactNode }) {
    console.log("render parent")
    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(c => c + 1);
    }

    return (
        <>
            <button onClick={handleClick}>
                +1
            </button>
            <button onClick={() => {
                setCount(n => n + 1);
                setCount(n => n + 1);
                setCount(n => n + 1);
            }}>
                +3
            </button>
            {children}
            <ShowsCount count={count} />
        </>
    )
}