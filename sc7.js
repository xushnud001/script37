let password = "Abc12345";

function checkPasswordStrength(){

    if(password.length < 6){
        console.log("Parol juda qisqa");
    }
    else{
        console.log("Parol uzunligi yaxshi");
    }

    if(/[A-Z]/.test(password)){
        console.log("Katta harf bor");
    }

    if(/[0-9]/.test(password)){
        console.log("Raqam bor");
    }

    if(/[a-z]/.test(password)){
        console.log("Kichik harf bor");
    }

}

checkPasswordStrength();