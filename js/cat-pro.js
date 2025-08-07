const getProduct = async() =>{

 const params =  new URLSearchParams(location.search);
 const category = params.get("name")
 const response = await axios.get(`https://dummyjson.com/products/category/smartphones/${category}`);
 console.log(response);

}
getProduct();