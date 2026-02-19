export async function callApiBooks(bookName) {
  const url = "https://openlibrary.org/search.json?title="+bookName;
  const headers = new Headers({
    "User-Agent": "LOG-Books joaquimcabral.2014@gmail.com)",
  });
  const options = {
    method: "GET",
    headers: headers,
  };

  var dataBooks;

  try {
    const response = await fetch(url, options); // Espera a resposta
    const data = await response.json();         // Espera transformar em JSON
    
    // Retorna os dados que você quer (os 10 primeiros docs)
    return data.docs.slice(0, 10); 
  } catch (error) {
    console.error("Error:", error);
    return []; // Retorna um array vazio em caso de erro
  }
}
