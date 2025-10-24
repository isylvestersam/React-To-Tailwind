import { useState } from 'react'
import './index.css'
import Header from './Header'
import Card from './Card'
import { CORE_CONCEPTS } from './CoreConcepts'
import TopicSelector from './TopicSelector'
import TopicCard from './TopicCard'
import { EXAMPLES } from './CoreConcepts'

function App() {
  const [currentTopic, setCurrentTopic] = useState(null)

  const topic = ['Components', 'Jsx', 'Props', 'State']
  
  function handleClick(topic) {
    setCurrentTopic(topic.toLowerCase())
  }

  return (
    <div className='min-h-screen bg-[#270947] pb-32 w-full'>
      <div className="container mx-auto flex flex-col items-center px-5">
        <Header />

        {/* Core Concepts Tab */}
        <div className='bg-[#140524] w-full flex flex-col items-center text-center mt-9 p-7 rounded-lg'>
          <h3 className='text-white text-xl font-semibold'>Core Concepts</h3>
          <div className='flex flex-col gap-10 mx-auto md:flex-row'>
            {CORE_CONCEPTS.map(concept => (
            <Card 
              image={concept.image}
              title={concept.title}
              description={concept.description}
            />
          ))}
          </div>
        </div>


        {/* Examples Tab */}
        <div className='mt-12 flex flex-col w-full'>
          <h3 className=' mr-auto text-xl text-gray-400 font-bold mb-5'>Examples</h3>
          <div className='flex gap-7 font-semibold text-white '>
            {topic.map((topic, index) => (
                <TopicSelector 
                  onClick={() => handleClick(topic)}
                  key={index}
                  isActive={currentTopic === topic.toLowerCase()}
                  > { topic } </TopicSelector>
            ))}
          </div>
          
          <div className="mt-4">
            { currentTopic ? (
              <TopicCard selectedTopic={currentTopic} />
            ) : (
              <p className='mt-5 text-white'>Please select a topic</p>
            )}
          </div>
        </div>
      </div>
      
    </div>
  )
}

export default App
