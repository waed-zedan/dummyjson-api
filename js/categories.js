const getCategories = async()=>{
    
    const response = await axios.get("https://dummyjson.com/products/category-list");
    console.log(response.data);

   const result = response.data.map((ele)=>{
     return `<div class='category'>
     
    <h3>${ele}</h3>
    <a href="./cat-pro.html?=${ele}">details</a>
    </div>`
    }).join('');
    console.log(result);
    document.querySelector(".categories-container").innerHTML = result ;

}
getCategories ();
