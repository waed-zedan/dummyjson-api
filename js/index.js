const getCategories = async()=>{
    
    const response = await axios.get("https://dummyjson.com/products/category-list");
    console.log(response.data);

   const result = response.data.map((ele)=>{
     return `<div class='category'>${ele}</div>`
    }).join('');
    console.log(result);
    document.querySelector(".categories-container").innerHTML = result ;

}
getCategories ();


const getProducts = async()=>{
    const response= await axios.get("https://dummyjson.com/products?limit=5");
    const products = response.data.products;

    const result = products.map( (ele)=>{
        return`
           <div class="product">
           <img src =" ${ele.thumbnail}"/>
           <h2>${ele.title}</h2>
           </div>
        `;
    }).join('');

    document.querySelector(".products-container").innerHTML = result ;
}
getProducts();
