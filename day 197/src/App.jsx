
import "./App.css";

function BookCard({ title, author, image }) {
  return (
    <div className="book-card">
      <img src={image} alt={title} />

      <div className="book-info">
        <h2>{title}</h2>
        <p>Author: {author}</p>
        <button>Read More</button>
      </div>
    </div>
  );
}

function App() {
  const bookLibrary = [
    {
      id: 1,
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400"
    },
    {
      id: 2,
      title: "Harry Potter",
      author: "J.K. Rowling",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400"
    },
    {
      id: 3,
      title: "The Book Thief",
      author: "Markus Zusak",
      image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400"
    },
    {
      id: 4,
      title: "Atomic Habits",
      author: "James Clear",
      image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400"
    },
    {
      id: 5,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400"
    }
  ];

  return (
    <div className="container">
      <h1>My Book Library</h1>
      <p className="subtitle">Discover your next favorite book</p>

      <div className="book-list">
        {bookLibrary.map((book) => (
          <BookCard
            key={book.id}
            title={book.title}
            author={book.author}
            image={book.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
