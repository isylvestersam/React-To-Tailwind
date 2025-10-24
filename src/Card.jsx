

const Card = ( { image, title, description } ) => {
    return ( 
        <div className="text-white flex flex-col gap-2 justify-center items-center">
            <img src={image} alt="" className='w-32'/>
            <h3 className="font-bold"> {title} </h3>
            <p className=""> {description} </p>
        </div>
    );
}
 
export default Card;