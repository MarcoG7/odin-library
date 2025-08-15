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

    let btn_read = createControlButton("book");
    let btn_edit = createControlButton("edit_pen");
    let btn_delete = createControlButton("bin");

    btn_read.addEventListener("click", () => {
        toggle_read(book);
    });

    btn_delete.addEventListener("click", () => {
        remove_book(book);
    });

    book_controls.appendChild(btn_read);
    book_controls.appendChild(btn_edit);
    book_controls.appendChild(btn_delete);

    book_card.appendChild(book_controls);

    return book_card;
}


function displayBookCards() {
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }

    for (book of myLibrary) {
        let book_card = createBookCard(book);
        container.appendChild(book_card);
    }
}


function toggle_read(book) {
    book.read = !book.read;
    console.log(book.read);
    displayBookCards();  // not efficient at all
}


function remove_book(book) {
    myLibrary.splice(myLibrary.lastIndexOf(book), 1);
    displayBookCards();
}


let container = document.querySelector("#container");

let btn_new_book = document.querySelector("#btn_new_book");
let dialog_new_book = document.querySelector("dialog");
let dialog_form = document.querySelector("form");

let dialog_submit = document.querySelector("#dialog_btn_submit");
let dialog_cancel = document.querySelector("#dialog_btn_cancel");

let dialog_book_name = document.querySelector("#book_title");
let dialog_book_author = document.querySelector("#book_author");
let dialog_book_pages = document.querySelector("#book_pages");
let dialog_book_read = document.querySelector("#book_read");

btn_new_book.addEventListener("click", () => {
    dialog_new_book.showModal();
});

function resetForm() {
    dialog_book_name.value = "";
    dialog_book_author.value = "";
    dialog_book_pages.value = "";
    dialog_book_read.checked = false;

}

dialog_cancel.addEventListener("click", () => {
    resetForm();
    dialog_new_book.close();
})

dialog_submit.addEventListener("click", () => {
    let name = dialog_book_name.value;
    let author = dialog_book_author.value;
    let pages = dialog_book_pages.value;
    let read = dialog_book_read.checked;

    if (name == "" || author == "" || pages == "") {
        alert("Fields are required");
        dialog_book_name.setAttribute("aria-invalid", "true");
        dialog_book_author.setAttribute("aria-invalid", "true");
        dialog_book_pages.setAttribute("aria-invalid", "true");
    } else {        
        addBookToLibrary(name, author, pages, read);
        displayBookCards();
        
        resetForm();
        dialog_new_book.close();
    }
});

addBookToLibrary("This is title 1", "Marcus", 245, true);
addBookToLibrary("This is title 2", "Something", 156, false);
addBookToLibrary("Another title 3", "Hello", 834, true);

displayBookCards();
