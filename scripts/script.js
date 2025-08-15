const myLibrary = [];


function Book(name, author, pages, read = false) {
    if (!new.target) {
        throw new Error("Must create book using 'new' operator");
    }

    this.id = crypto.randomUUID();
    this.name = name;
    this.author = author;
    this.pages = pages;
    this.read = read;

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

    let book_card = createBookCard(book);
    container.appendChild(book_card);
}


function createBookCard(book) {

    function createBookInfo(info) {
        let book_info = document.createElement("li");
        book_info.classList.add("book-info");
        book_info.textContent = info;

        return book_info;
    }

    function createControlButton(img) {
        let control_button = document.createElement("div");
        control_button.classList.add("book-control-icon");

        let control_icon = document.createElement("img");
        control_icon.setAttribute("src", `assets/icons/${img}.svg`);

        control_button.appendChild(control_icon);

        return control_button;
    }

    // BOOK CARD
    let book_card = document.createElement("div");
    book_card.classList.add("book-card");

    // Read-status (border color)
    if (book.read) {
        book_card.style["border-left"] = "5px solid rgba(0, 135, 0, 1)";
    }
    else {
        book_card.style["border-left"] = "5px solid rgba(255, 0, 0, 1)";
    }


    // BOOK TITLE
    let book_title = document.createElement("h2");
    book_title.classList.add("book-title");
    book_title.textContent = book.name;
    book_card.appendChild(book_title);


    // BOOK INFORMATION
    let book_info_list = document.createElement("ul");
    book_info_list.classList.add("book-info-list");

    let book_info1 = createBookInfo(book.author);
    let book_info2 = createBookInfo(book.pages);
    book_info_list.appendChild(book_info1);
    book_info_list.appendChild(book_info2);

    book_card.appendChild(book_info_list);


    // BOOK CONTROLS
    let book_controls = document.createElement("div");
    book_controls.classList.add("book-controls");

    let icon_read = createControlButton("book");
    let icon_edit = createControlButton("edit_pen");
    let icon_delete = createControlButton("bin");

    book_controls.appendChild(icon_read);
    book_controls.appendChild(icon_edit);
    book_controls.appendChild(icon_delete);

    book_card.appendChild(book_controls);

    return book_card;
}


let container = document.querySelector("#container");

addBookToLibrary("This is title 1", "Marcus", 245, true);
addBookToLibrary("This is title 2", "Something", 156, false);
addBookToLibrary("Another title 3", "Hello", 834, true);
