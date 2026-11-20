const body = document.querySelector("body");
const addBookBtn = document.querySelector("#add-book");
const cardContainer = document.querySelector(".card-container");

const newBookTitle = document.querySelector("#new-book-title");
const newBookAuthor = document.querySelector("#new-book-author");
const newBookPages = document.querySelector("#new-book-pages");
const newBookStatus = document.querySelector("#new-book-status");

const titleErrorSpan = document.querySelector('.error.title');
const authorErrorSpan = document.querySelector('.error.author');
const pagesErrorSpan = document.querySelector('.error.pages');
const statusErrorSpan = document.querySelector('.error.status');

const formDialog = document.querySelector("#form-dialog");

function resetFormDialog(){
    newBookTitle.value = null;
    newBookAuthor.value = null;
    newBookPages.value = null;
    newBookStatus.checked = null;
}

addBookBtn.addEventListener("click", (e) => {
    const newBook = createBookObj();
    renderBook(newBook);
    resetFormDialog();
    e.preventDefault();
})

const library = [];

class Book {
    constructor(title, author, pages, status) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.status = status;
    }

    getInfo() {
        return `Title: ${this.title}, Author: ${this.author}, Pages: ${this.pages}, Read Status: ${this.status}`;
    }

    toggleStatus() {
        this.status = !this.status;
    }
}

function createBtn(className, textContent) {
    const btn = document.createElement("button");
    btn.setAttribute("class", className)
    btn.textContent = textContent;

    return btn;
}

function addButtonsToCard(book, card) {
    const statusBtn = createBtn("status-btn", "Update Status");
    const removeBtn = createBtn("remove-btn", "Remove");

    const btnDiv = document.createElement("div");
    btnDiv.setAttribute("class", "btn-div");
    card.append(btnDiv);
    btnDiv.append(statusBtn);
    btnDiv.append(removeBtn);

    statusBtn.addEventListener("click", (e) => {
        book.toggleStatus();
        card.querySelector(".book-status-div").textContent = `Status: ${book.status}`;
    })

    removeBtn.addEventListener("click", (e) => {
        card.remove();
        statusBtn.remove();
        removeBtn.remove();
        const bookIndex = findBookIndex(book);
        library.splice(bookIndex, 1);
    })
}

function findBookIndex(book){
    return bookIndex = library.findIndex((element) => element.id === book.id)
}

const theHobbit = new Book("The Hobbit", "J.R.R. Tolkien", 310, true);

const theFellowshipoftheRing = new Book("The Fellowship of the Ring", "J.R.R. Tolkien", 423, true);

const theTwoTowers = new Book("The Two Towers", "J.R.R. Tolkien", 352, true);

const theReturnoftheKing = new Book("The Return of the King", "J.R.R. Tolkien", 416, true);

const tolkienBooks = [theHobbit, theFellowshipoftheRing, theTwoTowers, theReturnoftheKing];

function createBookObj() {
    const newBook = new Book(newBookTitle.value, newBookAuthor.value, newBookPages.value, newBookStatus.checked);

    library.push(newBook);

    return newBook;
}

function renderBook(newBook) {
    const bookCard = document.createElement("div");
    const bookTitleDiv = document.createElement("div");
    const bookAuthorDiv = document.createElement("div");
    const bookPagesDiv = document.createElement("div");
    const bookStatusDiv = document.createElement("div");
    
    bookTitleDiv.textContent = `Title: ${newBook.title}`;
    bookAuthorDiv.textContent = `Author: ${newBook.author}`;
    bookPagesDiv.textContent = `Pages: ${newBook.pages}`;
    bookStatusDiv.textContent = `Status: ${newBook.status}`;
    
    cardContainer.append(bookCard);
    bookCard.append(bookTitleDiv);
    bookCard.append(bookAuthorDiv);
    bookCard.append(bookPagesDiv);
    bookCard.append(bookStatusDiv);

    bookCard.setAttribute("class", "book-card");
    bookTitleDiv.setAttribute("class", "book-title-div");
    bookAuthorDiv.setAttribute("class", "book-author-div");
    bookPagesDiv.setAttribute("class", "book-pages-div");
    bookStatusDiv.setAttribute("class", "book-status-div");

    addButtonsToCard(newBook, bookCard);
    formDialog.hidePopover();
}

for(book of tolkienBooks){
    library.push(book);
    renderBook(book);
    console.log(library);
}

// custom validation when user tries to submit empty form field

// for each form field:
// add event listener type input
// check if input.validity.valid false
// add custom error message

// create error spans for each input field
// class error

newBookTitle.addEventListener('input', (e) => {
    console.log('inputing new book title');
    if(newBookTitle.validity.valueMissing){
        console.log('valueMissing');
        titleErrorSpan.textContent = 'required'
        titleErrorSpan.className = 'error title active'
    }
    else {
        titleErrorSpan.textContent = '';
        titleErrorSpan.className = 'error title';
    }
})

newBookAuthor.addEventListener('input', (e) => {
    console.log('inputing new book author');
    if(newBookAuthor.validity.valueMissing){
        console.log('valueMissing');
        authorErrorSpan.textContent = 'required'
        authorErrorSpan.className = 'error author active'
    }
    else {
        authorErrorSpan.textContent = '';
        authorErrorSpan.className = 'error author';
    }
})

newBookPages.addEventListener('input', (e) => {
    console.log('inputing new book pages');
    if(newBookPages.validity.valueMissing){
        console.log('valueMissing');
        pagesErrorSpan.textContent = 'required'
        pagesErrorSpan.className = 'error pages active'
    }
    else {
        pagesErrorSpan.textContent = '';
        pagesErrorSpan.className = 'error pages';
    }
})