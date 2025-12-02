let books=[
  {id: 1, titre: "Clean Code", auteur: "R. Martin", prix: 250, stock: 12 },
  { id: 2, titre: "You Don't Know JS", auteur: "Kyle Simpson", prix: 180, stock: 5 },
 { id: 3, titre: "Eloquent JavaScript", auteur: "Marijn Haverbeke", prix: 150, stock: 0 }
]; // tableau des livres n oublie pas ;

let max=books.length;  //never forget let

function addBook(titre, auteur, prix, stock){
  let book={
    id:++max,
    titre:titre,
    auteur:auteur,
    prix:prix,
    stock:stock
  };
  books.push(book);
}

function getBooksByAuthor(auteur){
   let livres=books.filter(book=>book.auteur==auteur);
   return   livres;

}

function valeurStock(){
    let total=0;
    for(let i=0;i<books.length;i++){

        total+=books[i].prix*books[i].stock;
    }
    return total;
}


function updateStock(id, newStock){
    for(let i=0;i<books.length;i++){
        if(books[i].id==id){
          books[i].stock=newStock;
          break;
        }
    }
}


function sortByPrice(){
  for(let i=0;i<books.length-1;i++){
    let indice_min=i;
    for(let j=i+1;j<books.length;j++){
      if(books[j].prix < books[indice_min].prix)
        indice_min=j ;
    }
    if(indice_min!=i){
      let aux=books[i];
      books[i]=books[indice_min];
      books[indice_min]=aux;
    }
  }
}