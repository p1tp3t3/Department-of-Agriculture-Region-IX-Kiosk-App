import SearchBar from "./search-bar"
import UserProfileList from "../list/search-user-list"

const SearchUserBar = ({ 
    setSearch, 
    search, 
    plc, 
    name,
    isSearchFocus, 
    focusSearch, 
    handleSearch, 
    list, 
    userType, 
    withLink,
    click,
    lim,
    def
}) => {
    return (
        <>
        <SearchBar
            setSearch={setSearch}
            name={name}
            search={search}
            isFocus={isSearchFocus}
            plc={plc}
            focus={focusSearch}
            handleSearch={handleSearch}
            w="w-full"
        />
        {search.length != 0 && (
            <div className="mt-2 absolute w-full">
                <UserProfileList
                    list={list}
                    lim={lim}
                    search={search}
                    authType={userType}
                    withLink={withLink}
                    event={click}
                    default={def}
                />
            </div>
        )}
        </>
    )
}
export default SearchUserBar