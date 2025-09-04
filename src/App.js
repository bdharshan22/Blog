import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import { Container } from '@mui/material';
import Header from './components/Header';
import Post from './components/Post';
import BlogPostDetail from './components/BlogPostDetail';

function App() {
  return (
    <Router>
      <Container>
        <Header />
        <Routes>
          <Route path="/" element={<Post />} />
          <Route path="/post/:id" element={<BlogPostDetail />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
