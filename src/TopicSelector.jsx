
const TopicSelector = ( {children, onClick, isActive} ) => {
    return (
        <div>
            <button onClick={onClick} className={`px-4 py-2 rounded-md transition-all duration-200 ease-out ${isActive ? 'bg-purple-600 text-white' : 'bg-transparent text-gray-400 hover:text-white' }`}> {children} </button>
        </div>
    );
}
 
export default TopicSelector;