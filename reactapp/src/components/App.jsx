import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import AddBook from './components/AddBook';
import ViewBooks from './components/ViewBooks';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/viewbooks" element={<ViewBooks />} />
          <Route path="/AddBook" element={<AddBook />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;