import { useState, useEffect } from 'react';
import axios from 'axios';

const ViewBooks = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await axios.get('http://localhost:8080/getAllBooks');
        setBooks(response.data);
      } catch (error) {
        console.error('Error fetching books:', error);
      }
    };
    fetchBooks();
  }, []);

  return (
    <div style={{ padding: '20px', marginBottom: '60px' }}>
      <h2 style={{ textAlign: 'center', color: '#333', marginBottom: '20px' }}>
        All Books
      </h2>
     <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
<thead>
<tr style={{ backgroundColor: '#f2f2f2' }}>
<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>
Book Title
</th>
<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>
Author Name
</th>
<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>
Genre
</th>
<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>
ISBN
</th>
<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>
Publisher
</th>
<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>
Year Published
</th>
</tr>
</thead>
<tbody>
{books.map(book => (
<tr key={book.bookId} style={{ '&:hover': { backgroundColor: '#f5f5f5' } }}>
<td style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>
{book.bookTitle}
</td>
<td style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>
{book.authorName}
</td>
<td style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>
{book.genre}
</td>
<td style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>
{book.isbn}
</td>
<td style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>
{book.publisher}
</td>
<td style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>
{book.yearPublished}
</td>
</tr>
))}
</tbody>
</table>
</div>
);
};

export default ViewBooks;