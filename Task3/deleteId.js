async function del() {
  let id = document.getElementById("deleteId").value;
  let msg = document.getElementById("deleteResult");

  let res = await fetch("https://dummyjson.com/products/" + id, { method: "DELETE" });
  let data = await res.json();

  //console.log(data); 

  if (data.isDeleted) {
    msg.innerText = "Product " + id + " deleted successfully ";
  } else {
    msg.innerText = "Product delete failed ";
  }
}


