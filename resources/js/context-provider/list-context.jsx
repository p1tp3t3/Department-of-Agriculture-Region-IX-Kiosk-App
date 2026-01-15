import { createContext } from "react";

const ListContext = createContext()

export function ListProvider({ children, editInfo, setter }) {
    return (
        <ListContext.Provider value={{ setter, editInfo }}>
            {children}
        </ListContext.Provider>
    )
}
export default ListContext