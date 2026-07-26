// JavaScript Level 2 Module 3 Project //

let productName = document.getElementById("productName");
let productQuantity = document.getElementById("productQuantity");
let productPrice = document.getElementById("productPrice");
let saveBtn = document.getElementById("saveBtn");
let message = document.getElementById("message");
let productList = document.getElementById("productList");

let products = [];
let editIndex = null;
let savedProducts = localStorage.getItem("products");

if (savedProducts !== null){
    products = JSON.parse(savedProducts)
}

function saveProducts () {
localStorage.setItem("products", JSON.stringify(products));}

function displayProducts (){
    productList.innerHTML="";
    products.forEach(function(product,index){
    
    productList.innerHTML += `

<div class="product-card">
    <h3>${product.name}</h3>
    <p class="productPrice" >${product.price}</p>
    <p class="productQuantity" >${product.quantity}</p>
    <div class="buttons-card">
    <button class="edit" onclick="editProduct (${index})">🖊 Edit</button>
    <button class="delete" onclick="deleteProduct (${index})">🗑 Delete</button>
    </div>
</div>
    `;
    })
}

saveBtn.addEventListener("click", function(){
    
    if(productName.value==="" || productQuantity.value==="" || productPrice.value===""){
    message.textContent="Please fill in all fields first! ⚠️";
    message.style.color ="red";
    return;
}

    // ال Objects //
    let product= {
        name: productName.value,
        quantity: "Quantity: " +productQuantity.value,
        price: "Price: $" +productPrice.value
    };
    
    if(editIndex === null){
        products.push(product);
        message.textContent="The product has been successfully added ✔️";
    } else {
        products[editIndex]=product;
        editIndex = null;
        saveBtn.innerText = "Save Product";
        message.textContent="The product has been successfully modified ✔️"
    }

    productName.value="";
    productQuantity.value="";
    productPrice.value="";

    saveProducts();
    displayProducts();

});

function deleteProduct (index){
    products.splice(index,1);

    saveProducts();
    displayProducts();

    message.textContent="The product is successfully deleted";
};

function editProduct(index){
    productName.value = products[index].name;
    productQuantity.value = products[index].quantity;
    productPrice.value = products[index].price;

    editIndex= index;
    saveBtn.textContent="🔄 Update"
}
