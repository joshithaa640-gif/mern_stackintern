/*let sum=function (){
    console.log(10+20)
}
sum();

let s1=function(a,b){
    console.log(a+b);}
    s1(10,20);

    let a=["joshi","kumar","sharma"];
    console.log(a);
    let s2=["joshi","kumar","sharma"];
    console.log(s2);
    console.log("Start");
    setTimeout(()=>{
        console.log("delayed time");
    },2000);
    console.log("waiting");
    console.log("End");
    const mypromise = new Promise((resolve,reject)=>{
let orderPlaced = false;
if(orderPlaced){
    resolve("order successfull");
}else{
    reject("order rejected");
}
})
mypromise.then((result)=>{
    console.log(result);
}).catch((error)=>{
    console.log(error);
}).finally(()=>{
    console.log("no orders");
});

*/
/*async function getDatas(){
    return "helloworld"
}
getDatas().then((res)=>{
    console.log(res)
})*/

function getDatas(){
    return new Promise((resolve)=>{
    setTimeout(()=>{
        console.log("delayed data")
 },2000)
 })
}
async function display(){
    console.log("start");
    await getDatas();
 
    console.log("end");
}
display()