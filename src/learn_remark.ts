//day1
let arr: number[] = [1, 2, 3, 4, 5];
let arr1:number[][] = [[1,2,3],[4,5,6]]
//先声明再赋值
let arr2:[boolean,string]=[true,"123"]
//如果后续通过任何方法向数组添加数据，也可以，后添加的数据是前面每个数据的联合类型
arr2.push("123")

let arr3:[string,number,boolean]
arr3=["张三",18,true]
arr3[0] = "李四"
arr3[1] = 20
arr3[2] = false

//day2
//可选属性?,任意属性[],只读属性readonly
let calculatePrice:(price:number,quantity:number)=>number;
calculatePrice = (price,quantity)=>{ 
  return price*quantity 
}
console.log(calculatePrice(30, 4));

function formatValue(value: string | number): string {
  if (typeof value === 'string') {
    return value.toUpperCase();
  } else {
    return value.toFixed(2);
  }
}

function getDiscountPrice(price: number, discount: number){
return price*(1-discount/100)
}
let finalPrice=getDiscountPrice(30, 10)
//day3
//type映射类型,接口:多继承,同名合并
interface Order{
  orderId:string,
  amount:number,
  isPaid:boolean
}
let order:Order={
  orderId:"123",
  amount:100,
  isPaid:true
}
order.amount=199
console.log(order)
//交叉类型&,一般是对象类型
//类型断言,联合类型断言为其中一个类型,父类型断言为子类型,断言为any类型
//枚举类型,省空间,好协作,好操作
//泛型,默认类型参数一般用于类,extends约束泛型T extends U T的范围大于U
function getFirst<T>(arr:T[]):T{
  return arr[0]
}
interface ResponseData<T> {
    code: number;
    message: string;
    data: T;
}
interface Product{
  id:number,
  name:string,
  price:number
}
let productResponse: ResponseData<Product[]>
productResponse = {
    code: 200,
    message: "Success",
    data: [
        { id: 1, name: "Product A", price: 10 },
        { id: 2, name: "Product B", price: 20 }
    ]
} 
interface ResponseData<T> {
    code: number;
    message: string;
    data: T;
}
function createResponse<T>(data: T): ResponseData<T> {
  return {
    code: 200,
    message: "Success",
    data: data
  }
}
class BankAccount{
  private balance:number;
  constructor(Balance:number){
    this.balance=Balance
  }
  deposit(amount:number):void{
    this.balance+=amount
  }
  withdraw(amount:number):void{
    this.balance-=amount
  }
  getBalance():number{
    return this.balance}
}
//day4
//task1

