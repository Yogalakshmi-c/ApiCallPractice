async function fetchPro() {
    const id = document.getElementById("productId").value;
    const resultDiv = document.getElementById("result");

    if (id === "") {
        resultDiv.innerText = "Enter product ID!";
        return;
    }

    resultDiv.innerText = "Loading";

    try {
        const res = await fetch("https://dummyjson.com/products/" + id);
        const data = await res.json();

        resultDiv.innerHTML = `
            <h3>${data.title}</h3>
            <p>Price: $${data.price}</p>
            <p>Brand: ${data.brand} </p>
            <p>${data.thumbnail}</p>
        `;
    } catch {
        resultDiv.innerText = "Product not found!";
    }
}
