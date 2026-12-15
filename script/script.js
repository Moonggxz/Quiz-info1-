let perguntas = document.querySelector('#perguntas')

const contador = (item) => {
    item.innerHTML = 'Começando <br>'
    for (let c = 1 ; c <= 3 ; c++) {
        setTimeout(function() {
            item.innerHTML += (`${c}  `)
        }, 500 * c)
    }
}

const limpar = (item) => {
    item.innerHTML = ""
}

const formatar = (item) => {
    item.value.toLowerCase().trim().replaceAll(' ','')
}

function terminarf() {
            let acertos = 0
            const p1 = document.getElementById('q1').value.toLowerCase().trim().replaceAll(' ','')
            const p2 = document.getElementById('q2').value.toLowerCase().trim().replaceAll(' ','')
            const p3 = document.getElementById('q3').value.toLowerCase().trim().replaceAll(' ','')
            const p4 = document.getElementById('q4').value.toLowerCase().trim().replaceAll(' ','')
            const p5 = document.getElementById('q5').value.toLowerCase().trim().replaceAll(' ','')
            const p6 = document.getElementById('q6').value.toLowerCase().trim().replaceAll(' ','')
            const p7 = document.getElementById('q7').value.toLowerCase().trim().replaceAll(' ','')
            const p8 = document.getElementById('q8').value.toLowerCase().trim().replaceAll(' ','')
            const p9 = document.getElementById('q9').value.toLowerCase().trim().replaceAll(' ','')


            if (p1.length === 0 || p2.length === 0 || p3.length === 0 || p4.length === 0 || p5.length === 0 || p6.length === 0 || p7.length === 0 || p8.length === 0 || p9.length === 0) {
                alert('Preencha as respostas!')
            } else {
                if (p1 === 'it' || p1 === 'itacoisa') {
                acertos += 1
            } 

            if (p2 === 'rosedawson' || p3 === 'rose' || p3 ==='dawson') {
                acertos += 1
            }

            if (p3 === 'anakin' || p3 === 'anakinskywalker') {
                acertos += 1
            }

            if (p4 === 'simba') {
                acertos += 1
            }

            if (p5 === 'anduril' || p5 === 'narsil') {
                acertos += 1
            }

            if (p6 === 'hal9000') {
                acertos += 1
            }

            if (p7 === 'parasita') {
                acertos += 1
            }

            if (p8 === 'tyledurden') {
                acertos += 1
            }

            if (p9 === 'piao' || p9 === 'peão' || p9 === 'peao') {
                acertos += 1
            }

            perguntas.innerHTML = 'Calculando resultado...'

            setTimeout(function() {
                perguntas.innerHTML = ''
                perguntas.innerHTML = `<div>Você acertou ${acertos}/9</div>`
                if (acertos < 3) {
                    perguntas.innerHTML += 'Tu não acertou basicamente quase nada'
                } else if (acertos >= 3 && acertos <= 5) {
                    perguntas.innerHTML += 'Quase foi bom' 
                } else if (acertos >= 6 && acertos < 9) {
                    perguntas.innerHTML += 'Por pouco :/'
                } else {
                    perguntas.innerHTML += 'Acertou 9/9 parabeins intelecto angelical'
                }

            }, 1000)


        }

            

            console.log(acertos)

        }

function play() {
    let generos = document.querySelector('#generos')
    let genero = document.querySelector('#genero')
    
    const imgfilme = document.createElement('img')
    imgfilme.setAttribute('id', 'imagemfilme')
    imgfilme.src = '../imagens/imagem-filme.png'

    let escolha = genero.value.trim().toLowerCase()

    if (genero.value.length == 0) {
        alert('Preencha o Campo do formulario')
        
    } else if (escolha == 'filme' || escolha == 'filmes' ) {
        // Filme
        limpar(generos)
        limpar(perguntas)
        contador(perguntas)
        

        setTimeout(function() {

            perguntas.innerHTML = ''

            perguntas.appendChild(imgfilme)

            perguntas.innerHTML += '<div><label for="q1">Q1) Qual é o filme famoso que fala de um palhaço assasino?</label> <br> <input type="text" name="q1" id="q1"></div>'
            
            perguntas.innerHTML += '<div><label for="q2">Q2) Em Titanic, como se chama a personagem interpretada por Kate Winslet?</label> <br> <input type="text" name="q2" id="q2"></div>'

            perguntas.innerHTML += '<div><label for="q3">Q3) Em Star Wars, quem é o pai de Luke Skywalker?</label> <br> <input type="text" name="q3" id="q3"></div>'

            perguntas.innerHTML += '<div><label for="q4">Q4) Qual é o nome do leão protagonista do filme O Rei Leão?</label> <br> <input type="text" name="q4" id="q4"></div>'

            perguntas.innerHTML += '<div><label for="q5">Q5) Em O Senhor dos Anéis, qual é o nome da espada quebrada que é reforjada para Aragorn?</label> <br> <input type="text" name="q5" id="q5"></div>'

            perguntas.innerHTML += '<div><label for="q6">Q6) Qual é o nome do computador com inteligência artificial que se rebela no filme 2001: Uma Odisseia no Espaço?</label> <br> <input type="text" name="q6" id="q6"></div>'

            perguntas.innerHTML += '<div><label for="q7">Q7) Qual filme sul-coreano venceu o Oscar de Melhor Filme em 2020?</label> <br> <input type="text" name="q7" id="q7"></div>'

            perguntas.innerHTML += '<div><label for="q8">Q8) Em Clube da Luta, qual é o nome do personagem interpretado por Brad Pitt?</label> <br> <input type="text" name="q8" id="q8"></div>'

            perguntas.innerHTML += '<div><label for="q9">Q9) Em A Origem (Inception), qual objeto Cobb gira para saber se está sonhando?</label> <br> <input type="text" name="q9" id="q9"></div>'


            perguntas.innerHTML += '<input type="button" value="Terminei o Quiz" class="botao" id="terminou" onclick = "terminarf()" >'

        }, 2000)

        
    } else if(escolha == 'anime' || escolha == 'animes' ) {
        // Anime
        limpar(generos)
        limpar(perguntas)
        contador(perguntas)

    } else if(escolha == 'desenho' || escolha == 'desenhos') {
        // Desenho
        limpar(generos)
        limpar(perguntas)
        contador(perguntas)

    } else if(escolha == 'matematica' ) {
        // Matematica
        limpar(generos)
        limpar(perguntas)
        contador(perguntas)


    } else if(escolha == 'serie' || escolha == 'series') {
        // Serie
        limpar(generos)
        limpar(perguntas)
        contador(perguntas)

    } else {
        perguntas.innerHTML  = `Gênero: <strong>${genero.value}</strong> Não é uma resposta valida!`
    }   
} 

