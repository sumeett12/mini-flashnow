const appName= "Mini Flashnow";
console.log(appName + " backend starting");

const product={
    id:1,
    name:"Hm Jeans Black color",
    price: 899,
    size: "M",
    inStock: true,
};

console.log(product.name)
console.log(product["price"])

const products = [
  product,
  { id: 2, name: "Blue Denim Jacket", price: 2499, size: "L", inStock: true },
  {id: 3, name: "windbreaker black color", price:1999, size: "S", inStock: true}
];

console.log(products.length)
console.log(products[1].name);

// cart count 
let cartcount=0
cartcount=cartcount+1;
console.log(`items in cart ${cartcount}`)


function getinstocksproducts(allproducts){
    const result=[];
    for(const p of allproducts){
        if(p.inStock===true){
            result.push(p)
        }
    }
    return result;
}

const available=getinstocksproducts(products);
console.log(`available products ${available.length}`);
console.log(available[1].name)

function getproductsbysize(all_products, size ){
    const size_result=[];
    for(const q of all_products){
        if(q.size===size){
            size_result.push(q);
        }
    }

    return size_result
}

let avail_size=getproductsbysize(products, "M");
console.log(`available items of this size are ${avail_size.length}`);


function greet(){
    console.log("we done coding in js today")
}


// day-3 async 

console.log("1.req aayi: product chaiyeh");

setTimeout(()=>{
    console.log("db se product aagaye");
},5000)

console.log("3.db se product bhej diya");