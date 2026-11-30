export {};

// 1. Interface Book
interface Book {
    title: string;
    author: string;
    isbn: string;
    publishedYear: number;
    genre?: string;
}

// 2. Class Library
class Library {
    private books: Book[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }

    public getBookDetails(isbn: string): string {
        const book = this.books.find((b) => b.isbn === isbn);

        if (!book) {
            return "Book with ISBN " + isbn + " not found";
        }

        const genre = book.genre ? book.genre : "Unknown";
        return "Title: " + book.title +
            ", Author: " + book.author +
            ", ISBN: " + book.isbn +
            ", Year: " + book.publishedYear +
            ", Genre: " + genre;
    }

    // Lets the child classes read the books, while books itself stays private
    protected getBooks(): Book[] {
        return this.books;
    }
}

// 3. Class DigitalLibrary
class DigitalLibrary extends Library {
    readonly website: string;

    constructor(website: string) {
        super();
        this.website = website;
    }

    public listBooks(): string[] {
        return this.getBooks().map((book) => book.title);
    }
}

// Create an instance and add some books
const myLibrary = new DigitalLibrary("www.mylibrary.com");

myLibrary.addBook({
    title: "Harry Potter",
    author: "J.K. Rowling",
    isbn: "111",
    publishedYear: 1997,
    genre: "Fantasy"
});

myLibrary.addBook({
    title: "1984",
    author: "George Orwell",
    isbn: "222",
    publishedYear: 1949,
    genre: "Dystopia"
});

myLibrary.addBook({
    title: "Clean Code",
    author: "Robert C. Martin",
    isbn: "333",
    publishedYear: 2008
});

// Print the details of the books
console.log("Library website: " + myLibrary.website);
console.log(myLibrary.getBookDetails("111"));
console.log(myLibrary.getBookDetails("222"));
console.log(myLibrary.getBookDetails("333"));
console.log(myLibrary.getBookDetails("999"));

// Print the list of all book titles
console.log(myLibrary.listBooks());