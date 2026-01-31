let arr=[2,3,4,5,6]
arr=arr.map((ele)=>{
    if(ele%2==0)return ele*ele;
    else return ele;
})
console.log(arr);
