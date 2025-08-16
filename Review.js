var arry=[1,2,3,4,5,6,7];
let evenarray=arry.filter(x=>x%2==0);
var sum=0;
let Count=0;
for(let num of evenarray){
sum=sum+num;
Count++;
}
let average=sum/Count;

console.log(sum);
console.log(average);

//Create a base class Shape with a method area().
//Extend it with Rectangle and Circle classes implementing their own area().

class Shape{
    
    area(){}
}
class Rectangle extends Shape{

    constructor(length,breadth){
        super();
        this.length=length;
        this.breadth=breadth;
    }
    area(){
        return this.length*this.breadth;
    }
}
class Circle extends Shape{
    constructor(radius){
        super();
        this.radius=radius;
    }
    area(){
        return Math.PI*this.radius*this.radius;
    }
}

const rec=new Rectangle(5,4);
console.log("area of a rectangle:",rec.area());

const circle=new Circle(7);
console.log("area of a circle:",circle.area());

let Employees=[{name:"Ravi",age:34,address:{city:"Hyderabad",state:"Telengana"}},
    {name:"Kamala",age:45,address:{city:"New Delhi",state:"Delhi"}},
    {name:"Lakshmi",age:38,address:{city:"Mumbai",state:"maharastra"}}
];

let ageabove40=Employees.filter(x=>x.age>40);
console.log(ageabove40);

Employees[0].department="IT";
Employees[1].department="HR";
Employees[2].department="IT";

console.log(Employees);

for(let emp of Employees){
if(emp.department=="IT"){
    emp.salary=50000;
}
if(emp.department=="HR"){
    emp.salary=30000;
}
}

console.log(Employees);

Employees[0].address.pincode=500633;
Employees[1].address.pincode=500666;
Employees[2].address.pincode=500678;

console.log(Employees);

for(let emp of Employees){
    if(emp.address.state=="maharastra"){
        emp.address.city="pune";
    }
}

console.log(Employees);