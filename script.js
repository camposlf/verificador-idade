function verificar() {

    var data = new Date() //cria a variável data pra que a gente possa puxar a partir dela o ano
    var ano = data.getFullYear() //cria a variável ano pra pegarmos o ano atual
    var fano = document.getElementById(`txtano`) //pega o ano inserido no formulário
    var resultado = document.querySelector(`div#resultado`) //cria a variável que vai guardar o resultado da validação da idade
    if(fano.value.length == 0 || fano.value > ano || Number(fano.value) < 1900){ // esse if valida se o valor inserido é válido ou se a caixa não tá vazia.
        window.alert(`[ERRO] Verifique os dados inseridos e tente novamente!`) //apita a mensagem de erro pro usuário
    } else { //faz a validação da idade, após a validação de dados inválidos terem sido feitos
        var fsex = document.getElementsByName(`radsex`) //cria a variável que vai guardar o sexo escolhido
        var idade = ano - Number(fano.value) // cria a variável idade, que calcula a partir do ano inserido no formulário, transforma em número e diminui do ano atual
        var genero = `` //cria a variável genero
        var img = document.createElement(`img`) //cria a variável pras imagens que vão vir
        img.setAttribute(`id`,`foto`) //cria um atributo pra variável que foi criada
        if (fsex[0].checked) {
            genero = `Homem`
            if (idade >= 0 && idade < 13){
                //criança
                img.setAttribute(`src`,`criancam.png`)
            } else if (idade >=13 && idade < 25){
                //jovem
                img.setAttribute(`src`,`jovemm.png`)
            } else if (idade >=25 && idade < 60){
                //adulto
                img.setAttribute(`src`,`adultom.png`)
            } else if (idade >=60){
                //idoso
                img.setAttribute(`src`,`idosom.png`)
            }
        } else if (fsex[1].checked){
            genero = `Mulher`
            if (idade >= 0 && idade < 13){
                //criança
                img.setAttribute(`src`,`criancaf.png`)
            } else if (idade >=13 && idade < 25){
                //jovem
                img.setAttribute(`src`,`jovemf.png`)
            } else if (idade >=25 && idade < 60){
                //adulto
                img.setAttribute(`src`,`adultof.png`)
            } else if (idade >=60){
                //idoso
                img.setAttribute(`src`,`idosof.png`)
            }
        }
        resultado.style.textAlign = `center` //bota o texto com o resultado centralizado
        resultado.innerHTML = `Detectamos ${genero} com ${idade} anos` //insere o texto com o resultado
        resultado.appendChild(img) //insere a imagem
    }
}