import { StarIcon,CirclePlay } from 'lucide-react'
import React from 'react'

const BookFeature = ({id, onToogle,icon}) => {
  return (
    <button onClick={() => onToogle(id)} >
     <CirclePlay className={`w-6 h-6 ${icon ? 'text-lime-600' : 'text-gray-300'}`} />
    </button>
    
  )
}

export default BookFeature