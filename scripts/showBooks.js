export function createCard(book){
    const items = document.getElementById('list-books');
    const newBook = document.createElement('div');
    newBook.classList.add("main__book-item");
    newBook.innerHTML = `
        <h3>${book.title}</h3>
        <p>Nome do Autor: ${book.author_name}</p>
        <br>
    `
    items.appendChild(newBook);
    
}