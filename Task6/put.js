async function putpro(){
    let id=document.getElementById("id").value;
    let title=document.getElementById("title").value;
    let brand=document.getElementById("brand").value;
    let price=document.getElementById("price").value;
    let result=document.getElementById("result");

    let res=await fetch("https://dummyjson.com/products/"+id,{
        method:"PUT",
        headers:{"Content-type":"application/json"},
        body:JSON.stringify({
            title:title,
            brand:brand,
            price:price
        })
    })
    let data=await res.json();
    console.log(data);

    if(data.id){
        result.innerText="product updated ID:"+data.id;
    }else{
        result.innerText="failed to update";
    }
}