import {products} from './data'
import {Product} from './types'
function addProduct(product:Product):void{
  products.push(product)
}
function getProductById(id:number):Product|undefined{
  return products.find((product)=>product.id===id)
}
function updateProductPrice(id: number, newPrice: number): boolean{
  const product = getProductById(id) 
  if(product){
    product.price = newPrice
    return true
  }
  return false
}
function deleteProduct(id: number): boolean{
  const product = getProductById(id)
  if(product){
    products.splice(products.indexOf(product), 1)
    return true
  }
  return false
}
export {addProduct,getProductById,updateProductPrice,deleteProduct}
