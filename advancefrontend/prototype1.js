function Product(name, price, category) {
    this.name=name;
    this.price=price;
    this.category=category;
}


// Add displayProduct() to Product.prototype

Product.prototype.displayProduct= function(){
    console.log("Price is ", this.price, " for products with name ",this.name);
}
Product.prototype.factoryName="AccioJob";


// Add applyDiscount() to Product.prototype
Product.prototype.applyDiscount=function(discontP)
{   
    this.price-=((this.price*discontP)/100);
}


let obj1= new Product("Mouse", 100, "eElectronics");


obj1.displayProduct();
obj1.applyDiscount(50);
obj1.displayProduct();

obj2=new Product('pen', 20, 'accessories');

console.log(obj1.displayProduct===obj2.displayProduct);

console.log(obj1.factoryName);
console.log(obj2.factoryName);


console.log(obj1.factoryName===obj2.factoryName);

// Create three product instances


// Display product details


// Apply discounts


// Display updated product details