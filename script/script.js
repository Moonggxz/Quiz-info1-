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
    return item.value.toLowerCase().trim().replaceAll(' ','')
}

function exibirResultado(acertos) {
    perguntas.innerHTML = 'Calculando resultado...'

    setTimeout(function() {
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

function terminarf() {
    let acertos = 0
    const p1 = formatar(document.getElementById('q1'))
    const p2 = formatar(document.getElementById('q2'))
    const p3 = formatar(document.getElementById('q3'))
    const p4 = formatar(document.getElementById('q4'))
    const p5 = formatar(document.getElementById('q5'))
    const p6 = formatar(document.getElementById('q6'))
    const p7 = formatar(document.getElementById('q7'))
    const p8 = formatar(document.getElementById('q8'))
    const p9 = formatar(document.getElementById('q9'))

    if (p1.length === 0 || p2.length === 0 || p3.length === 0 || p4.length === 0 || p5.length === 0 || p6.length === 0 || p7.length === 0 || p8.length === 0 || p9.length === 0) {
        alert('Preencha as respostas!')
    } else {
        if (p1 === 'it' || p1 === 'itacoisa') acertos += 1
        if (p2 === 'rosedawson' || p2 === 'rose' || p2 === 'dawson') acertos += 1
        if (p3 === 'anakin' || p3 === 'anakinskywalker') acertos += 1
        if (p4 === 'simba') acertos += 1
        if (p5 === 'anduril' || p5 === 'narsil') acertos += 1
        if (p6 === 'hal9000') acertos += 1
        if (p7 === 'parasita') acertos += 1
        if (p8 === 'tylerdurden') acertos += 1
        if (p9 === 'piao' || p9 === 'peão' || p9 === 'peao') acertos += 1

        exibirResultado(acertos)
    }
}

function terminara() {
    let acertos = 0
    const p1 = formatar(document.getElementById('q1'))
    const p2 = formatar(document.getElementById('q2'))
    const p3 = formatar(document.getElementById('q3'))
    const p4 = formatar(document.getElementById('q4'))
    const p5 = formatar(document.getElementById('q5'))
    const p6 = formatar(document.getElementById('q6'))
    const p7 = formatar(document.getElementById('q7'))
    const p8 = formatar(document.getElementById('q8'))
    const p9 = formatar(document.getElementById('q9'))

    if (p1.length === 0 || p2.length === 0 || p3.length === 0 || p4.length === 0 || p5.length === 0 || p6.length === 0 || p7.length === 0 || p8.length === 0 || p9.length === 0) {
        alert('Preencha as respostas!')
    } else {
        if (p1 === 'kurama' || p1 === 'raposadenovecaldas') acertos += 1
        if (p2 === 'light' || p2 === 'lightyagami' || p2 === 'kira') acertos += 1
        if (p3 === 'onepiece') acertos += 1
        if (p4 === 'eren' || p4 === 'erenyeager' || p4 === 'erenjaeger') acertos += 1
        if (p5 === 'vegeta') acertos += 1
        if (p6 === 'alphonse' || p6 === 'alphonseelric') acertos += 1
        if (p7 === 'nezuko' || p7 === 'nezukokamado') acertos += 1
        if (p8 === 'satorugojo' || p8 === 'gojo') acertos += 1
        if (p9 === 'gon' || p9 === 'gonfreecss') acertos += 1

        exibirResultado(acertos)
    }
}

function terminars() {
    let acertos = 0
    const p1 = formatar(document.getElementById('q1'))
    const p2 = formatar(document.getElementById('q2'))
    const p3 = formatar(document.getElementById('q3'))
    const p4 = formatar(document.getElementById('q4'))
    const p5 = formatar(document.getElementById('q5'))
    const p6 = formatar(document.getElementById('q6'))
    const p7 = formatar(document.getElementById('q7'))
    const p8 = formatar(document.getElementById('q8'))
    const p9 = formatar(document.getElementById('q9'))

    if (p1.length === 0 || p2.length === 0 || p3.length === 0 || p4.length === 0 || p5.length === 0 || p6.length === 0 || p7.length === 0 || p8.length === 0 || p9.length === 0) {
        alert('Preencha as respostas!')
    } else {
        if (p1 === 'walterwhite' || p1 === 'heisenberg') acertos += 1
        if (p2 === 'eleven' || p2 === 'onze') acertos += 1
        if (p3 === 'vecna' || p3 === 'henrycreel' || p3 === '001') acertos += 1
        if (p4 === 'professor' || p4 === 'oprofessor' || p4 === 'sergiomarquina') acertos += 1
        if (p5 === 'michaelscott' || p5 === 'michael') acertos += 1
        if (p6 === 'ragnar' || p6 === 'ragnarlothbrok') acertos += 1
        if (p7 === 'thomasehelby' || p7 === 'thomasshelby' || p7 === 'tommyshelby') acertos += 1
        if (p8 === 'jon' || p8 === 'jonsnow') acertos += 1
        if (p9 === '456' || p9 === 'seonggihun' || p9 === 'gihun') acertos += 1

        exibirResultado(acertos)
    }
}

function terminard() {
    let acertos = 0
    const p1 = formatar(document.getElementById('q1'))
    const p2 = formatar(document.getElementById('q2'))
    const p3 = formatar(document.getElementById('q3'))
    const p4 = formatar(document.getElementById('q4'))
    const p5 = formatar(document.getElementById('q5'))
    const p6 = formatar(document.getElementById('q6'))
    const p7 = formatar(document.getElementById('q7'))
    const p8 = formatar(document.getElementById('q8'))
    const p9 = formatar(document.getElementById('q9'))

    if (p1.length === 0 || p2.length === 0 || p3.length === 0 || p4.length === 0 || p5.length === 0 || p6.length === 0 || p7.length === 0 || p8.length === 0 || p9.length === 0) {
        alert('Preencha as respostas!')
    } else {
        if (p1 === 'omnitrix') acertos += 1
        if (p2 === 'scoobydoo' || p2 === 'scooby') acertos += 1
        if (p3 === 'aang') acertos += 1
        if (p4 === 'siriguejo' || p4 === 'eugenesiriguejo' || p4 === 'seusiriguejo') acertos += 1
        if (p5 === 'finn') acertos += 1
        if (p6 === 'gumball' || p6 === 'gumballwatterson') acertos += 1
        if (p7 === 'coragem') acertos += 1
        if (p8 === 'perry' || p8 === 'perryoornitorrinco' || p8 === 'agentep') acertos += 1
        if (p9 === 'billcipher' || p9 === 'bill') acertos += 1

        exibirResultado(acertos)
    }
}

function play() {
    let generos = document.querySelector('#generos')
    let genero = document.querySelector('#genero')

    let escolha = genero.value.trim().toLowerCase()

    if (genero.value.length == 0) {
        alert('Preencha o Campo do formulario')
        
    } else if (escolha == 'filme' || escolha == 'filmes' ) {
        // Filme
        const imgfilme = document.createElement('img')
        imgfilme.setAttribute('id', 'imagemfilme')
        imgfilme.src = '../imagens/imagem-filme.png'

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
            perguntas.innerHTML += '<input type="button" value="Terminei o Quiz" class="botao" id="terminou" onclick="terminarf()">'
        }, 2000)

    } else if (escolha == 'anime' || escolha == 'animes' ) {
        // Anime
        const imganime = document.createElement('img')
        imganime.setAttribute('id', 'imagemanime')
        imganime.src = '../imagens/imagem-anime.png'

        limpar(generos)
        limpar(perguntas)
        contador(perguntas)

        setTimeout(function() {
            perguntas.innerHTML = ''
            perguntas.appendChild(imganime)

            perguntas.innerHTML += '<div><label for="q1">Q1) Em Naruto, qual é o nome da Raposa de Nove Caudas selada dentro do protagonista?</label> <br> <input type="text" name="q1" id="q1"></div>'
            perguntas.innerHTML += '<div><label for="q2">Q2) Em Death Note, qual é o nome do estudante que encontra o caderno da morte?</label> <br> <input type="text" name="q2" id="q2"></div>'
            perguntas.innerHTML += '<div><label for="q3">Q3) Qual é o nome do tesouro lendário que Luffy procura para se tornar o Rei dos Piratas?</label> <br> <input type="text" name="q3" id="q3"></div>'
            perguntas.innerHTML += '<div><label for="q4">Q4) Em Attack on Titan, quem é o protagonista que possui o poder do Titã de Ataque?</label> <br> <input type="text" name="q4" id="q4"></div>'
            perguntas.innerHTML += '<div><label for="q5">Q5) Em Dragon Ball Z, quem é o príncipe dos Saiyajins?</label> <br> <input type="text" name="q5" id="q5"></div>'
            perguntas.innerHTML += '<div><label for="q6">Q6) Em Fullmetal Alchemist, qual é o nome do irmão de Edward Elric cuja alma foi presa em uma armadura?</label> <br> <input type="text" name="q6" id="q6"></div>'
            perguntas.innerHTML += '<div><label for="q7">Q7) Em Demon Slayer, qual é o nome da irmã de Tanjiro que foi transformada em oni?</label> <br> <input type="text" name="q7" id="q7"></div>'
            perguntas.innerHTML += '<div><label for="q8">Q8) Em Jujutsu Kaisen, qual é o nome do feiticeiro mais forte que usa uma venda nos olhos?</label> <br> <input type="text" name="q8" id="q8"></div>'
            perguntas.innerHTML += '<div><label for="q9">Q9) Em Hunter x Hunter, quem é o protagonista que sai em busca de seu pai Ging?</label> <br> <input type="text" name="q9" id="q9"></div>'
            perguntas.innerHTML += '<input type="button" value="Terminei o Quiz" class="botao" id="terminou" onclick="terminara()">'
        }, 2000)

    } else if (escolha == 'desenho' || escolha == 'desenhos') {
        // Desenho
        const imgdesenho = document.createElement('img')
        imgdesenho.setAttribute('id', 'imagemdesenho')
        imgdesenho.src = '../imagens/imagem-desenho.png'

        limpar(generos)
        limpar(perguntas)
        contador(perguntas)

        setTimeout(function() {
            perguntas.innerHTML = ''
            perguntas.appendChild(imgdesenho)

            perguntas.innerHTML += '<div><label for="q1">Q1) Em Ben 10, qual é o nome do relógio alienígena que permite Ben se transformar em vários heróis?</label> <br> <input type="text" name="q1" id="q1"></div>'
            perguntas.innerHTML += '<div><label for="q2">Q2) Qual é o nome do cachorro medroso que resolve mistérios junto com Salsicha e sua turma?</label> <br> <input type="text" name="q2" id="q2"></div>'
            perguntas.innerHTML += '<div><label for="q3">Q3) Em Avatar: A Lenda de Aang, qual é o nome do último dobrador de ar?</label> <br> <input type="text" name="q3" id="q3"></div>'
            perguntas.innerHTML += '<div><label for="q4">Q4) Em Bob Esponja, quem é o dono ganancioso do restaurante Siri Cascudo?</label> <br> <input type="text" name="q4" id="q4"></div>'
            perguntas.innerHTML += '<div><label for="q5">Q5) Em Hora de Aventura, qual é o nome do garoto humano melhor amigo do cão mágico Jake?</label> <br> <input type="text" name="q5" id="q5"></div>'
            perguntas.innerHTML += '<div><label for="q6">Q6) Qual é o nome do gato azul protagonista de O Incrível Mundo de Gumball?</label> <br> <input type="text" name="q6" id="q6"></div>'
            perguntas.innerHTML += '<div><label for="q7">Q7) Qual é o nome do cachorro rosa assustado que mora em Lugar Nenhum com Eustácio e Muriel?</label> <br> <input type="text" name="q7" id="q7"></div>'
            perguntas.innerHTML += '<div><label for="q8">Q8) Em Phineas e Ferb, qual é o nome do ornitorrinco de estimação que é um agente secreto?</label> <br> <input type="text" name="q8" id="q8"></div>'
            perguntas.innerHTML += '<div><label for="q9">Q9) Em Gravity Falls, qual é o nome do vilão triangular amarelo de um olho só?</label> <br> <input type="text" name="q9" id="q9"></div>'
            perguntas.innerHTML += '<input type="button" value="Terminei o Quiz" class="botao" id="terminou" onclick="terminard()">'
        }, 2000)

    } else if (escolha == 'matematica' ) {
        // Matematica
        limpar(generos)
        limpar(perguntas)
        contador(perguntas)

    } else if (escolha == 'serie' || escolha == 'series') {
        // Serie
        const imgserie = document.createElement('img')
        imgserie.setAttribute('id', 'imagemserie')
        imgserie.src = '../imagens/imagem-serie.png'

        limpar(generos)
        limpar(perguntas)
        contador(perguntas)

        setTimeout(function() {
            perguntas.innerHTML = ''
            perguntas.appendChild(imgserie)

            perguntas.innerHTML += '<div><label for="q1">Q1) Em Breaking Bad, qual é o nome do professor de química que passa a produzir metanfetamina?</label> <br> <input type="text" name="q1" id="q1"></div>'
            perguntas.innerHTML += '<div><label for="q2">Q2) Em Stranger Things, qual é o nome da garota com poderes telecinéticos que foge do laboratório de Hawkins?</label> <br> <input type="text" name="q2" id="q2"></div>'
            perguntas.innerHTML += '<div><label for="q3">Q3) Em Stranger Things, qual é o nome do principal vilão da 4ª temporada que ataca suas vítimas pelo Mundo Invertido?</label> <br> <input type="text" name="q3" id="q3"></div>'
            perguntas.innerHTML += '<div><label for="q4">Q4) Em La Casa de Papel, como é conhecido o líder e mente por trás dos assaltos?</label> <br> <input type="text" name="q4" id="q4"></div>'
            perguntas.innerHTML += '<div><label for="q5">Q5) Em The Office, qual é o nome do gerente regional da filial de Scranton da Dunder Mifflin?</label> <br> <input type="text" name="q5" id="q5"></div>'
            perguntas.innerHTML += '<div><label for="q6">Q6) Em Vikings, quem é o lendário guerreiro nórdico protagonista das primeiras temporadas?</label> <br> <input type="text" name="q6" id="q6"></div>'
            perguntas.innerHTML += '<div><label for="q7">Q7) Em Peaky Blinders, qual é o nome do líder da gangue de Birmingham?</label> <br> <input type="text" name="q7" id="q7"></div>'
            perguntas.innerHTML += '<div><label for="q8">Q8) Em Game of Thrones, qual é o nome do filho bastardo de Ned Stark que se junta à Patrulha da Noite?</label> <br> <input type="text" name="q8" id="q8"></div>'
            perguntas.innerHTML += '<div><label for="q9">Q9) Em Round 6 (Squid Game), qual é o número do jogador protagonista Seong Gi-hun?</label> <br> <input type="text" name="q9" id="q9"></div>'
            perguntas.innerHTML += '<input type="button" value="Terminei o Quiz" class="botao" id="terminou" onclick="terminars()">'
        }, 2000)

    } else {
        perguntas.innerHTML = `Gênero: <strong>${genero.value}</strong> Não é uma resposta valida!`
    }   
}
