const myLibrary = [];

function Book(name, author, pages, read = false) {
    if (!new.target) {
        throw new Error("Must create book using 'new' operator");
    }

    this.id = crypto.randomUUID();
    this.name = name;
    this.author = author;
    this.pages = pages;
    this.price = read;

    this.info = function() {
        if (this.read) {
            return `${this.name} by ${this.author}, ${this.pages} pages, already read`;
        } else {
            return `${this.name} by ${this.author}, ${this.pages} pages, not read yet`;
        }
    }
}

function addBookToLibrary(name, author, pages, read = false) {
    let book = new Book(name, author, pages, read);
    myLibrary.push(book);
}
