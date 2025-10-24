import { Component } from "react";
import { EXAMPLES } from "./CoreConcepts";


const TopicCard = ( {selectedTopic} ) => {
    const topicData = EXAMPLES[selectedTopic];
    const { title, description, code } = topicData
    

    return ( 
        <div className='bg-[#2F1D43] shadow-lg py-4 px-5 rounded-md text-white '>
            <h3 className='mb-4 font-bold'> { title } </h3>
            <p className='mb-5'> { description }</p>
            <pre className="overflow-x-auto "> { code } </pre>
        </div>
    );
}
 
export default TopicCard;