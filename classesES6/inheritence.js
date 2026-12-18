class Employee{
    constructor(name,id,sallary)
    {
        this.name=name;
        this.id=id;
        this.sallary=sallary;
    }
    displayDetails(){
        console.log(this.name,this.id, this.sallary);
    }
    calculateSalary(){

        console.log(this.sallary);
        return this.sallary;
    }
}



class Developer extends Employee{
   constructor(name,id,sallary,lang)
   {
           super(name,id,sallary);
           this.lang=lang;
   }

}




class SeniourDeveloper extends Developer{

    constructor(name,id,sallary,lang, experience)
    {

        super(name,id,sallary,lang);
        this.experience=experience;



    }


}



let emp1=new Employee("Akash", 1, 100000);

let empD= new SeniourDeveloper("Ajay",4,15000,'js',1);



console.log(empD);

empD.calculateSalary();