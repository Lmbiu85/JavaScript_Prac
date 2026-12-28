//A program that will allow you to add, update, find and remove products from the inventory. We will use an array of objects to represent your inventory, where each object will have name and quantity as the keys.
const inventory = [];
//find the product in the inventory and print its index if available if not  return -1.
function findProductIndex(productName){
    const product = productName.toLowerCase();
    for(let i = 0; i < inventory.length; i++){
        const item = inventory[i];
        if(item && typeof item.name.toLowerCase() === product){
            return i;
        }
    }
    return -1;
}
//A function that adds products to the inventory if its not present.
function addProduct(prodObj){
    const product = prodObj.name.toLowerCase();
    for(let i = 0; i < inventory.length;  i++){
        const item  = inventory[i];
        if(item && typeof item.name === "string" && item.name.toLowerCase() === product){
            item.quantity += Number(prodObj.quantity);
            console.log(`${item.name} quantity updated`);
            return;
        }
    }
    inventory.push({
        name: product;
        quantity: Number(prodObj.quantity)
    });
    console.log(`${newProduct} added to inventory`);
}
//A function removes a product from the inventory.
function removeProduct(proName, proQty){

}