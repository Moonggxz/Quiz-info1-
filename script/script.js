const contador = (item) => {
    for (let c = 1 ; c <= 3 ; c++) {
        setTimeout(function() {
            item.innerHTML += (`Contagem de começo ${c} <br>`)
        }, 500 * c)
    }
}

const limpar = (item) => {
    item.innerHTML = ""
}

function play() {
    let generos = document.querySelector('#generos')
    let genero = document.querySelector('#genero')
    let perguntas = document.querySelector('#perguntas')

    if (genero.value.length == 0) {
        alert('Preencha o Campo do formulario')
        
    } else if (genero.value.toLowerCase() == 'filme' || genero.value.toLowerCase() == 'filmes' ) {
        // Filme
        limpar(generos)
        limpar(perguntas)
        contador(perguntas)
        setTimeout(function() {
            perguntas.innerHTML = 'Q1) Qual é o filme que fala de um palhaço assasino: <input type="text" name="q1" id="q1"> <br>'
            perguntas.innerHTML += 'Q2) <br>'
            perguntas.innerHTML += '<input type="button" value="Terminei o Quiz" class="botao">'
        }, 2000)

        
        

    
    } else if(genero.value.toLowerCase() == 'anime' || genero.value.toLoweCase() == 'animes' ) {
        // Anime
        limpar(generos)
        limpar(perguntas)
        contador(perguntas)

    } else if(genero.value.toLowerCase() == 'desenho' || genero.value.toLowerCase() == 'desenhos') {
        // Desenho
        limpar(generos)
        limpar(perguntas)
        contador(perguntas)

    } else if(genero.value.toLowerCase() == 'matematica' ) {
        // Matematica
        limpar(generos)
        limpar(perguntas)
        contador(perguntas)


    } else if(genero.value.toLowerCase() == 'serie' || genero.value.toLoweCase() == 'series') {
        // Serie
        limpar(generos)
        limpar(perguntas)
        contador(perguntas)



    } else {
        perguntas.innerHTML  = `Gênero: <strong>${genero.value}</strong> Não é uma resposta valida!`
    }
} 

