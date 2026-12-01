let nom
let email
let senha
let csenha

function tam(){
    senha = document.getElementById('senha').value;
    if(senha.length < 8){
        alert("Porfavor digite uma senha com pelo menos 8 dígitos!"); 
        document.getElementById('senha').value = '';
        return;  
    }
}

function confirma() {
    csenha = document.getElementById('c-senha').value;
    senha = document.getElementById('senha').value;

    if(senha !== csenha){
        alert('Senha confirmada incorretamente');
        document.getElementById('c-senha').value = ''
        return;
    }
}

function enviar(){
    nom = document.getElementById('nome').value.trim();
    email = document.getElementById('email').value.trim();
    senha = document.getElementById('senha').value.trim();

    if(nome == '' || email == '' || senha == ''){
        alert("Dados inseridos inválidos");
        return;
    }

    csenha = document.getElementById('c-senha').value.trim();
    if(csenha == ''){
        alert('Porfavor confirme sua senha');
        document.getElementById('c-senha').value = ''
        return;
    }

    confirma()
    tam()

    let listaUsuarios = JSON.parse(localStorage.getItem('dadosUser')) || [];

    let user = {
        nome: nom,
        email: email,
        senha: senha
    }

    listaUsuarios.push(user);
    alert('Dados enviados com sucesso!');

    localStorage.setItem('dadosUser', JSON.stringify(listaUsuarios));

    document.getElementById('nome').value = ""
    document.getElementById('email').value = ""
    document.getElementById('senha').value = ""
    document.getElementById('c-senha').value = ""
}