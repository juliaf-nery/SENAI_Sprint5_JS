
//class contato

class contato {
    constructor(nome, email, cpf, sobrenome, telefone, contato) {
        this.nome = nome;
        this.email = email;
        this.cpf = cpf;
        this.sobrenome = sobrenome;
        this.telefone = telefone;
        this.contato = contato;
    }
}
//Extrai os dados do formulário criado em contato.html
function Post(form) {
    //Serve para ir atrás de cada campo do formulário (procurando pelo atributo name e extrair o valor digitado pelo usuário em cada input)
    let data = new contato(form.elements.namedItem("nome").value,
    // form.elements.namedItem(" ... ") = form = Olha o formulário .elements = e todos os campos(inputs, etc) dentro dele. namedItem = Depois procura o valor posto no campo especificado dentro dos (" ... ") no HTML .value = e pega o texto exato que o usuário digitou 
        form.elements.namedItem("email").value,
        form.elements.namedItem("cpf").value,
        form.elements.namedItem("sobrenome").value,
        form.elements.namedItem("telefone").value,
        form.elements.namedItem("contato").value);
    return data;
}
// O (e) represente o Evento (evento || e || evt) que acontece ao clicar no botão Enviar.
function Enviar(e) {
    // O comportamento padrão do navegador ao clicar no botão enviar(do tipo "submit") dentro de um formulário é reiniciar a página. Para evitar essa ação padrão e que o código JS seja interrompido e sejamos incapazes de fazer validações personalizadas com os valores inseridos usamos essa função = e.preventDefault()
    e.preventDefault();

    // document.getElementById = Faz com que busque no arquivo html o elemento com o id "nomeid"
    var nome = document.getElementById("nomeid");
    // Verifica se o valor de nome posto pelo usuário está diferente de vazio
    if (nome.value != "") {
        // document.querySelector = Faz com que busque o elemento form no arquivo html
        let pastaFormulario = document.querySelector("form");
        let resultado = Post(pastaFormulario);

        // Mensagem de alerta após aperta o botão de enviar  ||  nome.value = pega o valor que o usuário inseriu
        alert('Obrigado sr(a) ' + nome.value + ' os seus dados foram encaminhados com sucesso');
        console.log(resultado);
        
        // Serve para resetar o formulário ao apertar no botão de enviar, fazendo os campos ficarem em branco novamente
        pastaFormulario.reset();
        } 
}  

