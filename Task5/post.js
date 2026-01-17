async function postPro(){
    let title=document.getElementById("title").value;
    let brand=document.getElementById("brand").value;
    let price=document.getElementById("price").value;
    let result=document.getElementById("result");

    let res=await fetch("https://dummyjson.com/products/add",{
        method:"POST",
        headers:{"Content-type":"application/json"},
        body:JSON.stringify({
            title:title,
            brand:brand,
            price:price
        })

    });
    let data=await res.json();
    console.log(data);

    if(data.id){
        result.innerText="Product added" +  data.id;
    }else{
       result.innerText="Failed to add product";
    }
    
}