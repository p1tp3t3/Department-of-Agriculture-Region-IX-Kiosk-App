import { createContext } from "react"

const BroadcastContext = createContext()

export function BroadcastProvider({ children, response }) {
    return (
        <BroadcastContext.Provider value={{ response }}>
            {children}
        </BroadcastContext.Provider>
    )
}

export default BroadcastContext