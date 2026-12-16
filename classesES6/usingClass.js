class Student{
    constructor(sName,sRoll,sMarks)
    {
        this.name=sName;
        this.roll=sRoll;
        this.marks=sMarks;
    }
    displayDetails()
    {
        console.log(this.name,this.roll,this.marks);
    }
    getResult()
    {
        for(let x of this.marks)
        {
            if(x<40)return 'Fail';
        }
        return "Pass";
    }
}

let std1= new Student('Rajat',123,[40,59,69,79]);
let std12= new Student('Ajay',1,[49,91]);
std1.displayDetails();
console.log (std1.getResult());
std12.displayDetails();
console.log (std12.getResult());
console.log(std1.getResult===std12.getResult);

