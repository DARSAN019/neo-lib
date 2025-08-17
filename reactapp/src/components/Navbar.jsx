import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{
      backgroundColor: '#333',
      color: 'white',
      padding: '15px 0'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px'
      }}>
        <h2 style={{ margin: 0 }}>Neo Library Book Management</h2>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link 
            to="/" 
            style={{
              color: 'white',
              textDecoration: 'none',
              fontWeight: '500'
            }}
          >
            Home
          </Link>
          <Link 
            to="/viewbooks" 
            style={{
              color: 'white',
              textDecoration: 'none',
              fontWeight: '500'
            }}
          >
            Books Details
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;