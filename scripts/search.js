import { callApiBooks } from "./api.js";
import { createCard } from "./showBooks.js";

async function startSearch(bookName){
    const books = await callApiBooks(bookName);
    console.log(books);
    books.forEach(element => {
        createCard(element);
    });
}
const searchButton = document.getElementById("searchButton");
searchButton.addEventListener('click', () => {
    document.getElementById("list-books").innerHTML="";
    const bookName = document.getElementById('searchBookTextArea').value;
    startSearch(bookName);
});