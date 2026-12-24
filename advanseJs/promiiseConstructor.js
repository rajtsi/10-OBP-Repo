let my1stpromise= new Promise(
    (resolve,reject)=>{      
       setTimeout(() => {

        let isSuccess = true;
        if (isSuccess) {
            resolve("Data received");
        } else {
            reject("Unable to receive data");
        }

    }, 4000);

    }

);


console.log(my1stpromise);

my1stpromise.then(
    
    (result)=>{

    return 2;
})
.then((a)=>{})




// function  sub(smaNumber, capNumber)
// {
//     return capNumber-smaNumber;

// }



// sub(20,10);
