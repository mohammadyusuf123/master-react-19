import React, { useState } from 'react'
import SearchBook from './SearchBook'
import BookList from './BookList'

const Boimela = () => {
    const allBooks = [
        {
            id: 1,
            name: 'Book 1',
            author: 'Author 1',
            genre: 'Genre 1',
            isFavorite: true
        },
        {
            id: 2,
            name: 'Book 2',
            author: 'Author 2',
            genre: 'Genre 2',
            isFavorite: false
        },
        {
            id: 3,
            name: 'Book 3',
            author: 'Author 3',
            genre: 'Genre 3',            
            isFavorite: true
        }
    ]
    const [searchTerm, setSearchTerm] = useState('');
    const [books, setBooks] = useState(allBooks);
   
    const handleToogle = (id) => {
        console.log('Toggled book with id:', id);
        const updatedBooks = books.map(book => {
            if (book.id === id) {
                return {...book, isFavorite: !book.isFavorite}
            }
            return book
        })
        setBooks(updatedBooks)
    }
  return (
    <div className='w-full max-w-2xl mx-auto'>
      <h1 className='font-bold text-2xl text-center mt-5 text-lime-600'>This is Boimela App</h1>
      <SearchBook searchTerm={searchTerm} onSearchTerm={setSearchTerm} />
      <BookList books={books}
      onToogle={handleToogle} 
      searchTerm={searchTerm}
      />
    </div>
  )
}

export default Boimela