const getProduct = async()=>{

    const params = new URLSearchParams(location.search);
    const productId = params.get("prodId");
    const response = await axios.get(`https://dummyjson.com/products/${productId}`);
    
    const product = response.data ;
    document.querySelector(".products").innerHTML += `<h2>${product.title}</h2>
    <span>price: ${product.price}$</span>
    `;
    const result = product.reviews.map( (ele)=>{
        return`
       <div class="review">
       <h3>name :: ${ele.reviewerName}</h3>
       <P>${ele.comment}</P>
       </div> 
        `
    }).join('')
    document.querySelector(".reviews").innerHTML+=result;



}
getProduct();