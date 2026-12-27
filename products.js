
const sa = document.querySelector(".sa");

// let products = [
fetch('https://dummyjson.com/products')
    .then(res => res.json())
    .then(data => {
        let html = '';



        data.products.map(function (product) {
            html += ` 
            <div class="card">
                <img src=${product.images}>
                <p>${product.title}</p>
                <p>${product.price}</p>
                <button>buy now</button>
            </div>
        `
        })




        sa.innerHTML = html;
        console.log("inside")


    })

console.log("hjgshjd").console
.console



































