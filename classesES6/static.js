class Employee {
    constructor(name, salary) {
     this.eName=name;
     this.eSallary=salary;
    }

    // Create displayDetails() method
    displayDetails()
    {
        console.log(this.eName, this.eSallary);
    }



    static calculateAverageSalary(emparr)
    {
        let totalSallary=0;
        for(let x of emparr)
        {
            totalSallary+=x.eSallary;
        }
        if(emparr.length<1)return -1;
        return totalSallary/(emparr.length);

    }

}


let ep=[];

for(let i=0;i<4;i++)
{
    ep.push(new Employee(`Rajat${i}`, 100+i));
}


   let ans=Employee.calculateAverageSalary(ep);

   console.log(ans);


// Create employee instances


// Store them inside an array


// Display employee details


// Calculate and display average salary