import { Link } from 'react-router-dom';

const Home = () => {
  const libraryImage = 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80';
  
  return (
    <div style={{
      textAlign: 'center',
      padding: '40px 20px',
      marginBottom: '60px'
    }}>
      <h1 style={{ color: '#333', marginBottom: '30px' }}>
        Welcome to Neo Library Book Management System
      </h1>
      <img 
        src={libraryImage} 
        alt="Library" 
        style={{
          maxWidth: '100%',
          height: 'auto',
          borderRadius: '8px',
          boxShadow: '0 0 15px rgba(0,0,0,0.1)',
          marginBottom: '30px'
        }} 
      />
      <Link 
        to="/AddBook" 
        style={{
          display: 'inline-block',
          padding: '12px 30px',
          backgroundColor: '#4CAF50',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '4px',
          fontSize: '16px'
        }}
      >
        Add Book
      </Link>
    </div>
  );
};

export default Home;