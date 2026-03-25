const nums =[1,2,3,4];
const num1=nums.map (n=> n*2);
const num2=nums.filter(n=> n%2==0);
const num3=nums.reduce((sum,n)=> sum +n,0);
console.log(nums);
console.log(num1);
console.log(num2);
console.log(num3);