import { createContext } from "react";

const ListContext = createContext()

export function ListProvider({ children, editInfo, setter, viewInfo }) {
    return (
        <ListContext.Provider value={{ setter, editInfo, viewInfo }}>
            {children}
        </ListContext.Provider>
    )
}
export default ListContext