import ProductCart from "./ProductCart"

export default function ProductList({product,addToCart}){
    return(
        <div className="product-container">
         {product.map(product => 
         <ProductCart 
         key={product.id} 
         product={product} 
         addToCart={addToCart} />)}
        </div>
    )
}
