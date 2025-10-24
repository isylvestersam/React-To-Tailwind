import reactImg from './assets/react-core-concepts.png'

const Header = () => {
    return (
        <div className=' text-white text-center flex flex-col  items-center'>
            <img src={reactImg} alt="React Logo" className='w-32 ' />
            <h3 className='text-7xl font-bold bg-linear-to-l from-[#1FBCFF] via-purple-500 to-[#CB1EFF] bg-clip-text text-transparent mb-5'> React Essentials </h3>
            <p className='text-lg text-gray-500 font-semibold'>Fundamental React concepts you will need for almost any app you are going to build</p>
        </div>
    );
}

export default Header