import { callApiBooks } from "./api.js";

async function startSearch(bookName){
    const books = await callApiBooks(bookName);
    console.log(books);
}
const searchButton = document.getElementById("searchButton")
searchButton.addEventListener('click', () => {
    const termoBusca = document.getElementById('searchBookTextArea').value;
    startSearch(termoBusca);
});