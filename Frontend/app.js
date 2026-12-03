
const API_URL = 'http://localhost:8001/api/books';

const app = document.getElementById('app');

// Build frontend
app.innerHTML = `
    <h1>📚 My Books</h1>

    <input id="title" placeholder="Book title">
    <input id="author" placeholder="Author">

    <button id="addBtn">Add Book</button>

    <hr>

    <input id="search" placeholder="Search books">

    <div id="bookList">Loading books...</div>
`;

// Load books
async function loadBooks() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Failed to load books');

        const books = await response.json();

        displayBooks(books);
    } catch (error) {
        document.getElementById('bookList').textContent =
            error.message;
    }
}

// Display books
function displayBooks(books) {
    const list = document.getElementById('bookList');
    list.innerHTML = '';

    books.forEach(book => {
        const item = document.createElement('div');

        const title = document.createElement('h3');
        title.textContent = book.title;

        const author = document.createElement('p');
        author.textContent = book.author;

        item.append(title, author);
        list.appendChild(item);
    });
}

// Add book
document.getElementById('addBtn').addEventListener('click', async () => {
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;

    if (!title || !author) {
        alert('Enter title and author');
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ title, author })
        });

        if (!response.ok) throw new Error('Failed to add book');

        document.getElementById('title').value = '';
        document.getElementById('author').value = '';

        loadBooks();
    } catch (error) {
        alert(error.message);
    }
});

// Search books
document.getElementById('search').addEventListener('input', async event => {
    const response = await fetch(API_URL);
    const books = await response.json();

    const query = event.target.value.toLowerCase();

    displayBooks(books.filter(book =>
        (book.title || '').toLowerCase().includes(query) ||
        (book.author || '').toLowerCase().includes(query)
    ));
});

// Initial load
loadBooks();
