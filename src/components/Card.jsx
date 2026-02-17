import React from 'react'

const Card = (props) => {
  const { elem } = props    
  return (
    <div>
        <a href={elem.url}>
          <img className='h-40 w-44 object-cover rounded-2xl' src={elem.download_url}/>
          <h1 className='text-white text-center text-sm mt-2'>{elem.author}</h1>
        </a>    
    </div>
  )
}

export default Card