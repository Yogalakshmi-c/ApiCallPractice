fetch("https://dummyjson.com/products")
  .then(response => response.json())
  .then(data => {
    const box = document.getElementById("product-container");

    data.products.forEach(item => {
      box.innerHTML += `
        <div style="border:1px solid bg-gray-600; padding:10px; border-radius:10px; margin:10px;">
          <p><b>ID:</b> ${item?.id}</p>
          <h3>${item?.title}</h3>
          <p><b>Category:</b> ${item?.category}</p>
          <p><b>Brand:</b> ${item?.brand ||"-"}</p>
          <p><b>Price:</b> $${item?.price}</p>
          <p><b>Rating:</b> ${item?.rating}</p>
        </div>
      `;
    });
  })
  .catch(err => console.log("Error", err));


