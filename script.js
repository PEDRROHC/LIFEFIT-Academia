let formulario = document.getElementById("formulario");


formulario.addEventListener("submit", function(event){


event.preventDefault();



let nome = document.getElementById("nome").value;

let email = document.getElementById("email").value;

let telefone = document.getElementById("telefone").value;



if(nome === "" || email === "" || telefone === ""){


alert("Preencha todos os campos!");

return;


}



if(!email.includes("@")){


alert("Digite um email válido!");

return;


}



alert(
"Obrigado " + nome + "! Nossa equipe entrará em contato."
);



formulario.reset();



});