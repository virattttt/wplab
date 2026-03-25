
class Student{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }

    display(){
        console.log("Name: " + this.name + ", Age: " + this.age);
    }
}

let s1 = new Student("Rahul", 20);
s1.display();