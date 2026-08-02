import React from 'react'
import BookFeature from './BookFeature'

const BookList = ({books,onToogle,searchTerm}) => {
     const  filteredBooks = books.filter(book => book.name.toLowerCase().includes(searchTerm.toLowerCase()))
  return (
    <div className='mt-5 w-full'>
      <ul >
        {filteredBooks.map(book => (
          <li key={book.id} className='border-2 border-lime-500 rounded-2xl mb-2 p-2'>
           <div className='flex justify-between items-center'>
             <div >
                <h3 className='font-bold'>{book.name}</h3>
            <p>Author: {book.author}</p>
            <p>Genre: {book.genre}</p>
            </div>
            <div>
                <BookFeature id={book.id} onToogle={onToogle} icon={book.isFavorite}/>
            </div>
           </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default BookList