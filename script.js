let books = ["The Great Gatspy", "Sons and Lovers", "To kill a Mockingbird", "Pride and prejudice"]

function addFront(){
    let inputValue = document.getElementById("bookText").value;
    books.unshift(inputValue);
    displayBooks();
}

function addBack(){
    let inputValue = document.getElementById("bookText").value;
    books.push(inputValue); 
    displayBooks();
}

function removeFront(){
    let inputValue = document.getElementById("bookText").value;
     books.shift(inputValue);
     displayBooks();
}

function removeBack(){
    let inputValue = document.getElementById("bookText").value;
    books.pop(inputValue);
    displayBooks();
}

function displayBooks(){
    // bookList.innerHTML = ""
    let html = ""
    if(books.length === 0 ){
        html = `<p>No books on shelf</p>`
    }else{
    html = ` <h3>Front of Shelf</h3><ol>`
    for(let i = 0; i < books.length; i++){
        html+= `<li>${books[i]}</li>`
    }
    html += `</ol><h3>End of Shelf</h3>`
    }


    document.getElementById("bookList").innerHTML = html;
}
displayBooks();