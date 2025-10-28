import React, { useState, useEffect } from 'react';
import { Container, Paper, Box, IconButton, useTheme, ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

import AddBookForm from './components/AddBookForm';
import BookList from './components/BookList';
import EditBookModal from './components/EditBookModal';
import DeleteConfirmationPopup from './components/DeleteConfirmationPopup';

function App() {
  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null);
  const [deleteBook, setDeleteBook] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
    },
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await axios.get('/api/books');
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    }
  };

  const handleBookAdded = (newBook) => {
    setBooks([...books, newBook]);
  };

  const handleBookUpdated = (updatedBook) => {
    setBooks(books.map(book => 
      book._id === updatedBook._id ? updatedBook : book
    ));
    setEditBook(null);
  };

  const handleBookDeleted = (bookId) => {
    setBooks(books.filter(book => book._id !== bookId));
    setDeleteBook(null);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="lg">
        <Box sx={{ 
          minHeight: '100vh', 
          py: 4,
          display: 'flex',
          flexDirection: 'column',
          gap: 3
        }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <IconButton onClick={() => setDarkMode(!darkMode)} color="inherit">
              {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Box>

          <Paper sx={{ p: 3 }}>
            <AddBookForm onBookAdded={handleBookAdded} />
          </Paper>

          <Paper sx={{ p: 3 }}>
            <BookList 
              books={books}
              onEditBook={setEditBook}
              onDeleteBook={setDeleteBook}
            />
          </Paper>

          <EditBookModal
            book={editBook}
            open={!!editBook}
            onClose={() => setEditBook(null)}
            onBookUpdated={handleBookUpdated}
          />

          <DeleteConfirmationPopup
            book={deleteBook}
            open={!!deleteBook}
            onClose={() => setDeleteBook(null)}
            onBookDeleted={handleBookDeleted}
          />
        </Box>
      </Container>
      <ToastContainer position="bottom-right" />
    </ThemeProvider>
  );
}

export default App;