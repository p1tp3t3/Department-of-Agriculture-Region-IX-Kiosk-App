const ProfilePicture = ({
    size = 4,
    src = null,
    border = { size: '', color: '' },
    rounded = false
}) => {
    
    return (
        <div 
            className={`grid relative object-cover z-0 flex-shrink-0`} 
            style={{height: (`${size}rem`), width: (`${size}rem`)}}
            id='profile-picture'>
            <div className={`object-cover ${rounded ? 'rounded-full' : ''} overflow-hidden w-full h-full`} style={{ border: `${border.size}px solid ${border.color}` }}>
                <img src={(src != null) ? src : ''} alt=""/>
            </div>
        </div>
    )
}  
export default ProfilePicture