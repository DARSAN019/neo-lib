import { useState } from 'react';
import axios from 'axios';

const AddBook = () => {
  const [bookData, setBookData] = useState({
    bookTitle: '',
    authorName: '',
    genre: '',
    isbn: '',
    publisher: '',
    yearPublished: ''
  });

  const [errors, setErrors] = useState({});
  const genres = ['Fiction', 'Non-Fiction', 'Sci-Fi', 'Fantasy', 'Mystery'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookData({ ...bookData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!bookData.bookTitle.trim()) newErrors.bookTitle = 'Book Title is required';
    if (!bookData.authorName.trim()) newErrors.authorName = 'Author Name is required';
    if (!bookData.genre) newErrors.genre = 'Genre is required';
    if (!bookData.isbn.trim()) newErrors.isbn = 'ISBN is required';
    if (!bookData.publisher.trim()) newErrors.publisher = 'Publisher is required';
    if (!bookData.yearPublished.trim()) newErrors.yearPublished = 'Year Published is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        await axios.post('http://localhost:8080/addBook', bookData);
        alert('Book Added Successfully');
        setBookData({
          bookTitle: '',
          authorName: '',
          genre: '',
          isbn: '',
          publisher: '',
          yearPublished: ''
        });
      } catch (error) {
        console.error('Error adding book:', error);
      }
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '20px' }}>
      <div style={{
        width: '100%',
        maxWidth: '600px',
        backgroundColor: '#f9f9f9',
        padding: '30px',
        borderRadius: '8px',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)'
      }}>
<h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>
          Register a New Book
        </h2>
        
        <form onSubmit={handleSubmit}>
          {/* Book Title */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
              Book Title
            </label>
            <input
              type="text"
              name="bookTitle"
              value={bookData.bookTitle}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '16px'
              }}
            />
            {errors.bookTitle && (
              <span style={{ color: '#d32f2f', fontSize: '14px', marginTop: '5px', display: 'block' }}>
                {errors.bookTitle}
              </span>
            )}
          </div>

          {/* Author Name */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
              Author Name
            </label>
            <input
              type="text"
              name="authorName"
              value={bookData.authorName}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '16px'
              }}
            />
{errors.authorName && (
              <span style={{ color: '#d32f2f', fontSize: '14px', marginTop: '5px', display: 'block' }}>
                {errors.authorName}
              </span>
            )}
          </div>

          {/* Genre Dropdown */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
              Genre
            </label>
            <select
              name="genre"
              value={bookData.genre}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '16px',
                height: '40px'
              }}
            >
              <option value="">Select Genre</option>
              {genres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
            {errors.genre && (
              <span style={{ color: '#d32f2f', fontSize: '14px', marginTop: '5px', display: 'block' }}>
                {errors.genre}
              </span>
            )}
          </div>

          {/* ISBN */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
              ISBN
            </label>
            <input
              type="text"
              name="isbn"
              value={bookData.isbn}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '16px'
              }}
            />
            {errors.isbn && (
              <span style={{ color: '#d32f2f', fontSize: '14px', marginTop: '5px', display: 'block' }}>
                {errors.isbn}
              </span>
            )}
          </div>
{/* Publisher */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
              Publisher
            </label>
            <input
              type="text"
              name="publisher"
              value={bookData.publisher}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '16px'
              }}
            />
            {errors.publisher && (
              <span style={{ color: '#d32f2f', fontSize: '14px', marginTop: '5px', display: 'block' }}>
                {errors.publisher}
              </span>
            )}
          </div>

          {/* Year Published */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
              Year Published
            </label>
            <input
              type="text"
              name="yearPublished"
              value={bookData.yearPublished}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '16px'
              }}
            />
            {errors.yearPublished && (
              <span style={{ color: '#d32f2f', fontSize: '14px', marginTop: '5px', display: 'block' }}>
                {errors.yearPublished}
              </span>
            )}
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Add Book
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBook;
