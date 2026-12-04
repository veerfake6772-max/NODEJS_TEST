const a = 20;
const b = 30;

function add(){
    console.log(a+b);
    
}

function sub() {
    console.log(a-b);
    
}
function multiply() {
    console.log(a * b);
    
}
function div() {
    console.log(a / b);
    
}

// add();
// sub();
// multiply()
// div()


class Calculator{
    /**
     * 
     */
    
    square(n) {
        console.log(n*n);
        
    }
}

module.exports={add,sub,multiply,div,Calculator}