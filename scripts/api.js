const url = "https://openlibrary.org/search.json?q=test";
const headers = new Headers({
    "User-Agent": "LOG-Books joaquimcabral.2014@gmail.com)"
});
const options = {
    method: 'GET',
    headers: headers
};

fetch(url, options)
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error));