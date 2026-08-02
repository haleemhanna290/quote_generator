const api_url="https://dummyjson.com/quotes/random";
const quote=document.getElementById('quote');
const author=document.getElementById('author')

async function getquote(url){
    const response = await fetch(url);
    var data= await response.json();
    console.log(data);
    quote.innerHTML=data.quote;
    author.innerHTML=data.author;

    
}
getquote(api_url);
function tweet(){
    const text=`${quote.innerHTML}-${author.innerHTML}`;
    window.open("https://twitter.com/intent/tweet?text="+encodeURIComponent(text),"_blank");
}