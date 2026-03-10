let container = document.createElement("div") ;
document.body.appendChild(container);
container.style.display = "flex";
container.style.flexWrap = "wrap" ;


function memo () {
    let card = document.createElement("div") ;
    let title = document.createElement("h2") ;
    let price = document.createElement("p") ;
    let image = document.createElement("img") ;

    let head = document.createTextNode ("iphone promax") ;
    let para = document.createTextNode ("250$") ;
    image.src = "img/shopping.webp" ;
    title.appendChild(head) ;
    price.appendChild(para) ;
    container.appendChild(card) ;
    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(price);
    card.style.width = "300px" ;
    card.style.padding = "20px" ;
    card.style.margin = "10px" ;
    title.style.paddingLeft = "30px" ;
    price.style.paddingLeft = "70px" ;
     price.style.fontSize = "30px"
    
    title.style.color = "green" ; 
    price.style.color = "red" ;


    
    
    
    image.style.width = "70%" ;


}
for (let i = 0 ; i<8 ; i++){
    memo () ;
}



