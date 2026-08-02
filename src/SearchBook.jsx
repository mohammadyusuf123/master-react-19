import React from 'react'

const SearchBook = ({ searchTerm, onSearchTerm }) => {
  return (
    <div className=' mt-5 w-full flex items-center'>
        <input 
            className='border-2 border-lime-500 focus:outline-lime-600 rounded-md w-full p-2' 
            type="text" 
            placeholder='Search Book'
            value={searchTerm}
            onChange={(e) => onSearchTerm(e.target.value)}
        />
        <button
        onClick={() => alert('Search button clicked!')}
        className='bg-lime-600 text-white rounded-md px-7 py-2  ml-1.5 cursor-pointer '>Add</button>
    </div>
  )
}

export default SearchBook