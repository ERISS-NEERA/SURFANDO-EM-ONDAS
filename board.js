document.addEventListener('DOMContentLoaded', () => {
    // ================================= //
    //          CONFIGURAÇÃO INICIAL      //
    // ================================= //

    // Elementos da página
    const boardElement = document.getElementById('game-board');
    const svgPathElement = document.getElementById('board-path-svg');
    const uiPlayerName = document.getElementById('currentPlayerName');
    const diceElement = document.getElementById('dice');
    const rollDiceButton = document.getElementById('rollDiceButton');
    const questionModal = document.getElementById('question-modal');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const confirmAnswerButton = document.getElementById('confirmAnswerButton');
    const gameViewport = document.getElementById('game-viewport');
    const gameAlertModal = document.getElementById('game-alert-modal');
    const gameAlertText = document.getElementById('game-alert-text');
    const gameAlertOkButton = document.getElementById('game-alert-ok-button');

    // BANCO DE DADOS DE PERGUNTAS (VERSÃO COMPLETA E SEM ABREVIAÇÕES)
    const questionBank = [
        { question: "O que caracteriza uma onda transversal?", options: ["A vibração é paralela à propagação", "A vibração é perpendicular à propagação", "Não há vibração", "A onda não se propaga"], answer: 1 },
        { question: "Qual é a unidade de frequência no Sistema Internacional?", options: ["Hertz (Hz)", "Metro (m)", "Segundo (s)", "Watt (W)"], answer: 0 },
        { question: "O fenômeno da difração é mais acentuado quando o tamanho do obstáculo é...", options: ["Muito maior que o comprimento de onda", "Igual à amplitude da onda", "Próximo ao comprimento de onda", "Irrelevante"], answer: 2 },
        { question: "O som é um exemplo de qual tipo de onda?", options: ["Transversal e Eletromagnética", "Longitudinal e Mecânica", "Transversal e Mecânica", "Longitudinal e Eletromagnética"], answer: 1 },
        { question: "O que é o período de uma onda?", options: ["A distância entre duas cristas", "O número de oscilações por segundo", "O tempo para uma oscilação completa", "A altura da crista"], answer: 2 },
        { question: "Qual fenômeno ondulatório permite que óculos de sol polarizados reduzam o brilho?", options: ["Refração", "Polarização", "Interferência", "Difração"], answer: 1 },
        { question: "O Efeito Doppler descreve a mudança na frequência de uma onda percebida por um observador quando...", options: ["A amplitude da onda muda", "Há movimento relativo entre a fonte e o observador", "A onda muda de meio", "A onda é refletida"], answer: 1 },
        { question: "Qual das seguintes cores do espectro visível tem o menor comprimento de onda?", options: ["Vermelho", "Verde", "Azul", "Violeta"], answer: 3 },
        { question: "A velocidade de uma onda é calculada pela fórmula:", options: ["v = λ / f", "v = f / λ", "v = λ * f", "v = λ + f"], answer: 2 },
        { question: "O que acontece em uma interferência construtiva?", options: ["As ondas se anulam", "As ondas se somam, aumentando a amplitude", "A frequência da onda aumenta", "A velocidade da onda diminui"], answer: 1 },
        { question: "Qual das seguintes ondas eletromagnéticas tem a maior frequência?", options: ["Ondas de rádio", "Micro-ondas", "Luz visível", "Raios Gama"], answer: 3 },
        { question: "O eco é um exemplo clássico de qual fenômeno?", options: ["Reflexão", "Refração", "Absorção", "Difração"], answer: 0 },
        { question: "A altura do som (agudo ou grave) está relacionada a qual grandeza da onda sonora?", options: ["Amplitude", "Velocidade", "Frequência", "Timbre"], answer: 2 },
        { question: "O que é o comprimento de onda (λ)?", options: ["A distância percorrida pela onda em um segundo", "O tempo de uma vibração", "A distância entre dois pontos consecutivos em mesma fase", "A energia transportada pela onda"], answer: 2 },
        { question: "Ondas mecânicas, como o som, precisam de um meio material para se propagar.", options: ["Verdadeiro", "Falso", "Depende da frequência", "Depende da amplitude"], answer: 0 },
        { question: "A luz do Sol, ao passar por um prisma, se decompõe nas cores do arco-íris. Isso é a...", options: ["Dispersão", "Polarização", "Difusão", "Ressonância"], answer: 0 },
        { question: "O que é amplitude de uma onda?", options: ["A distância do ponto de equilíbrio à crista", "A distância entre duas cristas", "O número de ondas por segundo", "O tempo de uma onda"], answer: 0 },
        { question: "Qual cientista propôs que a luz era composta de partículas (fótons)?", options: ["Thomas Young", "Isaac Newton", "Christiaan Huygens", "Albert Einstein"], answer: 3 },
        { question: "Em uma interferência destrutiva, duas ondas de mesma amplitude...", options: ["Dobram de tamanho", "Se anulam completamente", "Tornam-se mais rápidas", "Mudam de direção"], answer: 1 },
        { question: "O timbre de um som nos permite diferenciar...", options: ["Sons fortes e fracos", "Sons agudos e graves", "Sons da mesma frequência e intensidade, mas de fontes diferentes", "A direção do som"], answer: 2 },
        { question: "Qual é a relação entre período (T) e frequência (f)?", options: ["T = f", "T = 1 / f", "T = f * 2", "T = f / 2"], answer: 1 },
        { question: "Ondas de rádio e micro-ondas são exemplos de ondas...", options: ["Sonoras", "Mecânicas", "De torção", "Eletromagnéticas"], answer: 3 },
        { question: "Quando uma onda passa de um meio para outro, sua __________ nunca muda.", options: ["Velocidade", "Amplitude", "Frequência", "Comprimento de onda"], answer: 2 },
        { question: "O sonar de navios e submarinos utiliza qual fenômeno para detectar objetos?", options: ["Reflexão de ondas sonoras", "Difração da luz", "Refração de ondas de rádio", "Polarização de micro-ondas"], answer: 0 },
        { question: "A intensidade de uma onda sonora está relacionada à sua...", options: ["Frequência", "Amplitude", "Velocidade", "Fase"], answer: 1 },
        { question: "A 'quebra' de uma taça de cristal ao ser exposta a uma frequência sonora específica é um exemplo de...", options: ["Ressonância", "Efeito Doppler", "Absorção", "Atenuação"], answer: 0 },
        { question: "Qual parte do olho humano é responsável por focar a luz, agindo como uma lente?", options: ["Íris", "Retina", "Cristalino", "Pupila"], answer: 2 },
        { question: "Ondas na superfície da água são um exemplo de ondas...", options: ["Apenas longitudinais", "Apenas transversais", "Mistas (longitudinais e transversais)", "Eletromagnéticas"], answer: 2 },
        { question: "O que acontece com o comprimento de onda da luz quando ela passa do ar para a água?", options: ["Aumenta", "Diminui", "Permanece o mesmo", "Depende da cor"], answer: 1 },
        { question: "A unidade 'decibel' (dB) é usada para medir...", options: ["Frequência sonora", "Altura do som", "Nível de intensidade sonora", "Timbre"], answer: 2 },
        { question: "Quem realizou o famoso experimento da dupla fenda, provando a natureza ondulatória da luz?", options: ["Isaac Newton", "Albert Einstein", "Thomas Young", "Galileu Galilei"], answer: 2 },
        { question: "Ondas estacionárias são formadas pela...", options: ["Superposição de duas ondas que se propagam em sentidos opostos", "Onda que não se propaga", "Onda com frequência zero", "Difração de uma única onda"], answer: 0 },
        { question: "Os nós de uma onda estacionária são pontos de...", options: ["Amplitude máxima", "Amplitude nula", "Frequência máxima", "Energia máxima"], answer: 1 },
        { question: "Qual das alternativas contém apenas ondas eletromagnéticas?", options: ["Som, Luz, Raios-X", "Infravermelho, Ultrassom, Rádio", "Luz, Micro-ondas, Ultravioleta", "Som, Rádio, Luz"], answer: 2 },
        { question: "A fibra óptica funciona baseada no princípio da...", options: ["Difração total", "Reflexão total", "Refração total", "Interferência total"], answer: 1 },
        { question: "A velocidade da luz no vácuo é de aproximadamente...", options: ["300 km/s", "30.000 km/s", "300.000 km/s", "3.000.000 km/s"], answer: 2 },
        { question: "Por que o céu é azul?", options: ["Porque o mar é azul", "Devido à dispersão da luz solar pelas moléculas do ar", "Devido à absorção da luz vermelha", "Porque o Sol emite luz azul"], answer: 1 },
        { question: "O que são ondas de choque?", options: ["Ondas sonoras de baixa frequência", "Ondas formadas quando a fonte se move mais rápido que o som", "Ondas que não transportam energia", "Ondas eletromagnéticas no vácuo"], answer: 1 },
        { question: "Em qual dos meios o som se propaga mais rapidamente?", options: ["Ar", "Água", "Aço", "Vácuo"], answer: 2 },
        { question: "O controle remoto da TV usa qual tipo de onda para se comunicar?", options: ["Rádio", "Infravermelho", "Bluetooth", "Ultrassom"], answer: 1 },
        { question: "O que é um pulso de onda?", options: ["Uma onda contínua", "Uma perturbação única que se propaga", "A frequência da onda", "A velocidade da onda"], answer: 1 },
        { question: "A crista de uma onda é o ponto de...", options: ["Máxima elongação positiva", "Máxima elongação negativa", "Elongação nula", "Velocidade nula"], answer: 0 },
        { question: "O vale de uma onda é o ponto de...", options: ["Máxima elongação positiva", "Máxima elongação negativa", "Elongação nula", "Frequência máxima"], answer: 1 },
        { question: "A refração ocorre porque a onda muda de...", options: ["Frequência", "Amplitude", "Velocidade", "Timbre"], answer: 2 },
        { question: "Qual o nome do fenômeno que ocorre quando uma onda contorna um obstáculo?", options: ["Reflexão", "Difração", "Refração", "Absorção"], answer: 1 },
        { question: "Ondas sísmicas (terremotos) são um tipo de onda...", options: ["Eletromagnética", "Sonora", "Mecânica", "Estacionária"], answer: 2 },
        { question: "Qual princípio afirma que cada ponto de uma frente de onda se comporta como uma nova fonte de ondas?", options: ["Princípio de Huygens", "Princípio de Newton", "Princípio de Pascal", "Princípio de Arquimedes"], answer: 0 },
        { question: "A formação de um arco-íris é um exemplo de...", options: ["Difração e reflexão", "Dispersão e reflexão interna", "Apenas polarização", "Apenas interferência"], answer: 1 },
        { question: "O ultrassom utilizado em exames médicos tem uma frequência...", options: ["Abaixo da audição humana", "Dentro da audição humana", "Acima da audição humana", "Igual à da luz visível"], answer: 2 },
        { question: "A luz pode se comportar como onda e como partícula. Isso é chamado de...", options: ["Teoria da Relatividade", "Dualidade onda-partícula", "Efeito Fotoelétrico", "Mecânica Clássica"], answer: 1 },
        { question: "O que é um laser?", options: ["Luz natural concentrada", "Luz de uma única cor", "Amplificação da luz por emissão estimulada de radiação", "Luz branca polarizada"], answer: 2 },
        { question: "Em uma corda de violão, os sons mais agudos são produzidos por cordas...", options: ["Mais longas e grossas", "Mais curtas e finas", "Com menor tensão", "Feitas de nylon"], answer: 1 },
        { question: "Qual fenômeno explica a formação de 'zonas de silêncio' em uma sala de concerto?", options: ["Refração", "Interferência destrutiva", "Difração", "Efeito Doppler"], answer: 1 },
        { question: "As micro-ondas aquecem alimentos ao agitar principalmente qual molécula?", options: ["Sal", "Gordura", "Açúcar", "Água"], answer: 3 },
        { question: "Qual cor é resultado da sobreposição de luzes vermelha e verde?", options: ["Azul", "Branco", "Ciano", "Amarelo"], answer: 3 },
        { question: "A orelha humana consegue perceber sons em qual faixa de frequência?", options: ["0 Hz a 20 Hz", "20 Hz a 20.000 Hz", "20.000 Hz a 40.000 Hz", "Qualquer frequência"], answer: 1 },
        { question: "O que acontece com a frequência de uma sirene de ambulância que se aproxima de você?", options: ["Parece mais grave", "Parece mais aguda", "Não muda", "O som desaparece"], answer: 1 },
        { question: "A velocidade de propagação de uma onda eletromagnética no vácuo...", options: ["Depende da frequência", "Depende da amplitude", "É sempre a mesma (c)", "É zero"], answer: 2 },
        { question: "Um tsunami é uma onda gigante causada principalmente por...", options: ["Ventos fortes", "Atividade vulcânica no mar ou terremotos", "A atração da Lua", "Correntes marítimas"], answer: 1 },
        { question: "O que são 'batimentos' sonoros?", options: ["Pulsos de energia", "A variação periódica na intensidade de um som", "O mesmo que timbre", "Sons de alta frequência"], answer: 1 },
        { question: "A luz branca é...", options: ["Uma cor primária", "A ausência de luz", "A sobreposição de todas as cores do espectro visível", "Uma onda mecânica"], answer: 2 },
        { question: "O que significa dizer que uma onda 'sofreu reflexão'?", options: ["Ela mudou de direção ao passar de meio", "Ela foi absorvida pelo objeto", "Ela contornou um objeto", "Ela incidiu numa superfície e voltou ao meio de origem"], answer: 3 },
        { question: "O infravermelho é uma onda de calor?", options: ["Sim, é o calor em si", "Não, mas é associada à radiação térmica emitida pelos corpos", "Não, é uma onda sonora", "Sim, e é visível a olho nu"], answer: 1 },
        { question: "O que acontece quando a luz muda de um meio mais refringente para um menos refringente?", options: ["Sua velocidade aumenta", "Sua velocidade diminui", "Sua frequência aumenta", "Sua frequência diminui"], answer: 0 },
        { question: "Qual das seguintes não é uma onda eletromagnética?", options: ["Raios X", "Ultrassom", "Luz ultravioleta", "Ondas de TV"], answer: 1 },
        { question: "O fenômeno que permite que o som 'faça curvas' é a...", options: ["Reflexão", "Refração", "Polarização", "Difração"], answer: 3 },
        { question: "A intensidade de uma onda é proporcional ao quadrado de sua...", options: ["Frequência", "Velocidade", "Amplitude", "Massa"], answer: 2 },
        { question: "O Sol é uma fonte de ondas que se propagam por qual processo?", options: ["Condução", "Convecção", "Irradiação", "Evaporação"], answer: 2 },
        { question: "Em um tubo sonoro fechado, o comprimento de onda do som fundamental é...", options: ["Igual ao comprimento do tubo (L)", "2 vezes o comprimento do tubo (2L)", "Metade do comprimento do tubo (L/2)", "4 vezes o comprimento do tubo (4L)"], answer: 3 },
        { question: "Em um tubo sonoro aberto, o comprimento de onda do som fundamental é...", options: ["Igual ao comprimento do tubo (L)", "2 vezes o comprimento do tubo (2L)", "Metade do comprimento do tubo (L/2)", "4 vezes o comprimento do tubo (4L)"], answer: 1 },
        { question: "Qual cor de objeto absorve a maior parte da luz visível?", options: ["Branco", "Preto", "Vermelho", "Espelhado"], answer: 1 },
        { question: "A propriedade da luz que pode ser descrita pelo modelo de raios retilíneos é a...", options: ["Propagação retilínea", "Difração", "Interferência", "Polarização"], answer: 0 },
        { question: "A formação de miragens em desertos é explicada pela...", options: ["Reflexão da luz na areia", "Refração da luz nas camadas de ar com diferentes temperaturas", "Difração da luz no calor", "Polarização da luz pela umidade"], answer: 1 },
        { question: "A 'voz' de um instrumento musical está relacionada ao seu...", options: ["Volume", "Ritmo", "Timbre", "Tom"], answer: 2 },
        { question: "Os óculos 3D de cinema funcionam, em geral, utilizando o princípio da...", options: ["Refração", "Difração", "Polarização", "Dispersão"], answer: 2 },
        { question: "A crista de uma onda eletromagnética é composta por...", options: ["Um campo elétrico máximo e um campo magnético máximo", "Apenas um campo elétrico máximo", "Apenas um campo magnético máximo", "Nenhum campo, apenas energia"], answer: 0 },
        { question: "A energia de um fóton (partícula de luz) é diretamente proporcional à sua...", options: ["Velocidade", "Amplitude", "Frequência", "Massa"], answer: 2 },
        { question: "Qual das seguintes é uma aplicação de ondas longitudinais?", options: ["Transmissão de rádio", "Forno de micro-ondas", "Exame de ultrassonografia", "Luz de laser"], answer: 2 },
        { question: "A Lei de Snell-Descartes descreve o fenômeno da...", options: ["Reflexão", "Refração", "Difração", "Polarização"], answer: 1 },
        { question: "O que são frentes de onda?", options: ["A direção de propagação da onda", "A energia da onda", "Linhas que conectam pontos de mesma fase em uma onda", "A amplitude da onda"], answer: 2 },
        { question: "Em uma onda estacionária, os ventres são pontos de...", options: ["Amplitude máxima", "Amplitude nula", "Velocidade nula", "Energia mínima"], answer: 0 },
        { question: "O que acontece com uma onda ao encontrar um obstáculo muito maior que seu comprimento de onda?", options: ["Ela o contorna facilmente", "Ela é principalmente refletida ou absorvida", "Ela o atravessa sem alteração", "Ela aumenta de frequência"], answer: 1 },
        { question: "Qual o principal motivo de não conseguirmos ver a difração da luz em portas ou quinas no dia a dia?", options: ["A luz não sofre difração", "A difração da luz só ocorre na água", "O comprimento de onda da luz é muito pequeno comparado à porta", "Nossos olhos não percebem a difração"], answer: 2 },
        { question: "O que é 'fase' de uma onda?", options: ["A sua cor", "A sua velocidade", "A sua posição no ciclo em um determinado instante", "A sua energia"], answer: 2 },
        { question: "Duas fontes sonoras emitem sons com frequências de 440 Hz e 442 Hz. O que será ouvido?", options: ["Um único som de 441 Hz", "Silêncio total", "Um batimento com frequência de 2 Hz", "Dois sons separados claramente"], answer: 2 },
        { question: "A radiação ultravioleta (UV) é perigosa porque tem...", options: ["Baixa frequência e alta energia", "Alta frequência e alta energia", "Baixa frequência e baixa energia", "Alta frequência e baixa energia"], answer: 1 },
        { question: "Por que não existe som no espaço sideral?", options: ["Porque a gravidade é zero", "Porque não há meio material para a propagação", "Porque é muito frio", "Porque as ondas são refletidas pelos planetas"], answer: 1 },
        { question: "Qual a principal diferença entre ondas de rádio AM e FM?", options: ["A velocidade", "A forma como a informação é codificada na onda (amplitude vs frequência)", "O meio de propagação", "A cor da onda"], answer: 1 },
        { question: "O que é um corpo negro em termodinâmica?", options: ["Um objeto que não reflete luz", "Um objeto que absorve toda a radiação que incide sobre ele", "Um objeto que só emite radiação infravermelha", "Um buraco negro"], answer: 1 },
        { question: "A 'cor' de uma estrela está relacionada à sua...", options: ["Distância", "Idade", "Massa", "Temperatura"], answer: 3 },
        { question: "Ondas de matéria, propostas por De Broglie, sugerem que...", options: ["Toda matéria é uma onda", "Apenas elétrons se comportam como ondas", "Partículas em movimento têm um comprimento de onda associado", "Ondas não têm matéria"], answer: 2 },
        { question: "O forno de micro-ondas opera em uma frequência de ressonância com qual molécula?", options: ["Água", "Oxigênio", "Sal", "Proteína"], answer: 0 },
        { question: "Qual fenômeno permite que a internet chegue por fibra óptica?", options: ["Reflexão interna total", "Difração da luz", "Interferência construtiva", "Efeito Doppler"], answer: 0 },
        { question: "A imagem formada por um espelho plano é...", options: ["Real, invertida e menor", "Virtual, direita e do mesmo tamanho", "Real, direita e maior", "Virtual, invertida e do mesmo tamanho"], answer: 1 }
    ];

    let shuffledQuestions = [];

    // COORDENADAS DAS CASAS (Layout Espiral com 100 Casas)
    const spaceCoordinates = (function() {
        const coords = []; const totalSpaces = 100; const spacing = 160;
        let x = 2000; let y = 2000; let direction = 0; let stepsInSegment = 1;
        let stepCount = 0; let turnCount = 0;
        for (let i = 0; i < totalSpaces; i++) {
            coords.push({ x, y });
            switch (direction) {
                case 0: x += spacing; break; case 1: y -= spacing; break;
                case 2: x -= spacing; break; case 3: y += spacing; break;
            }
            stepCount++;
            if (stepCount >= stepsInSegment) {
                stepCount = 0; direction = (direction + 1) % 4; turnCount++;
                if (turnCount % 2 === 0) { stepsInSegment++; }
            }
        }
        return coords;
    })();

    const playerColors = ['#FF00FF', '#00FFFF', '#FFFF00', '#00FF00', '#FF5733', '#FFFFFF'];
    let players = [], pawns = [], playerPositions = [], currentPlayerIndex = 0;
    let currentDiceRoll = 0, currentQuestion = null;
    let isPanning = false, startX, startY, boardTranslateX = 0, boardTranslateY = 0, startTranslateX = 0, startTranslateY = 0;

    function showGameAlert(message) {
        return new Promise(resolve => {
            gameAlertText.textContent = message;
            gameAlertModal.classList.remove('hidden');
            const okClickListener = () => {
                gameAlertModal.classList.add('hidden');
                gameAlertOkButton.removeEventListener('click', okClickListener);
                resolve();
            };
            gameAlertOkButton.addEventListener('click', okClickListener);
        });
    }

    function shuffleArray(array) {
        let currentIndex = array.length, randomIndex;
        while (currentIndex !== 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;
            [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
        }
        return array;
    }

    function initGame() {
        const playersDataString = localStorage.getItem('surfandoEmOndasPlayers');
        if (!playersDataString) {
            showGameAlert("Nenhum jogador encontrado! Redirecionando para o início.").then(() => {
                window.location.href = 'index.html';
            });
            return;
        }
        players = JSON.parse(playersDataString);
        shuffledQuestions = shuffleArray([...questionBank]);
        drawBoardPath();
        createBoard();
        createPawns();
        playerPositions = new Array(players.length).fill(0);
        updateTurnUI();
        focusOnPawn(pawns[currentPlayerIndex]);
    }

    function createBoard() {
        spaceCoordinates.forEach((coord, i) => {
            const space = document.createElement('div');
            space.classList.add('space');
            space.id = `space-${i}`;
            space.style.left = `${coord.x}px`;
            space.style.top = `${coord.y}px`;
            space.textContent = i + 1;
            if (i === 0) space.classList.add('start');
            if (i === spaceCoordinates.length - 1) {
                space.classList.add('end');
                space.textContent = "FIM";
            }
            boardElement.appendChild(space);
        });
    }

    async function handleAnswer() {
        const selectedOption = document.querySelector('input[name="answer"]:checked');
        if (!selectedOption) {
            await showGameAlert("Por favor, selecione uma resposta.");
            return;
        }
        questionModal.classList.add('hidden');
        const isCorrect = parseInt(selectedOption.value) === currentQuestion.answer;
        const currentPosition = playerPositions[currentPlayerIndex];
        let targetPosition;
        if (isCorrect) {
            targetPosition = currentPosition + currentDiceRoll;
        } else {
            let stepsBack = (currentDiceRoll === 1) ? 1 : Math.floor(currentDiceRoll / 2);
            targetPosition = currentPosition - stepsBack;
        }
        if (targetPosition >= spaceCoordinates.length - 1) {
            targetPosition = spaceCoordinates.length - 1;
        }
        if (targetPosition < 0) {
            targetPosition = 0;
        }
        await movePawnAnimated(currentPlayerIndex, currentPosition, targetPosition);
        if (playerPositions[currentPlayerIndex] >= spaceCoordinates.length - 1) {
            await showGameAlert(`Parabéns, Jogador ${players[currentPlayerIndex].player}! Você venceu!`);
            rollDiceButton.disabled = true;
        } else {
            nextTurn();
        }
    }

    function nextTurn() {
        currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
        updateTurnUI();
        focusOnPawn(pawns[currentPlayerIndex]);
        rollDiceButton.disabled = false;
        diceElement.textContent = '?';
    }
    
    function showQuestion() {
        if (shuffledQuestions.length === 0) {
            console.log("Todas as perguntas foram usadas! Reembaralhando...");
            shuffledQuestions = shuffleArray([...questionBank]);
        }
        currentQuestion = shuffledQuestions.pop();
        questionText.textContent = currentQuestion.question;
        optionsContainer.innerHTML = '';
        currentQuestion.options.forEach((option, index) => {
            optionsContainer.innerHTML += `<div class="option-item"><input type="radio" id="option${index}" name="answer" value="${index}" class="option-radio"><label for="option${index}" class="option-label">${option}</label></div>`;
        });
        questionModal.classList.remove('hidden');
    }

    function drawBoardPath() {
        if (spaceCoordinates.length < 2 || !svgPathElement) return;
        const offset = 50; 
        let pathData = `M ${spaceCoordinates[0].x + offset} ${spaceCoordinates[0].y + offset}`;
        for (let i = 1; i < spaceCoordinates.length; i++) { pathData += ` L ${spaceCoordinates[i].x + offset} ${spaceCoordinates[i].y + offset}`; }
        const pathBackground = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        pathBackground.setAttribute('d', pathData); pathBackground.setAttribute('class', 'path-background');
        const pathForeground = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        pathForeground.setAttribute('d', pathData); pathForeground.setAttribute('class', 'path-foreground');
        svgPathElement.appendChild(pathBackground); svgPathElement.appendChild(pathForeground);
    }

    function createPawns() {
        players.forEach((player, i) => {
            const pawn = document.createElement('div');
            pawn.classList.add('pawn'); pawn.id = `pawn-${i}`; pawn.style.backgroundImage = `url('${player.scientist.img}')`;
            pawn.style.borderColor = playerColors[i]; pawn.style.boxShadow = `0 0 10px ${playerColors[i]}, 0 0 15px ${playerColors[i]}`;
            const offset = 50 - 20; const startCoord = spaceCoordinates[0];
            pawn.style.left = `${startCoord.x + offset + (i * 4)}px`; pawn.style.top = `${startCoord.y + offset + (i * 4)}px`;
            boardElement.appendChild(pawn); pawns.push(pawn);
        });
    }

    async function movePawnAnimated(pawnIndex, start, end) {
        const pawn = pawns[pawnIndex]; const offset = 50 - 20; let currentPos = start;
        const direction = end > start ? 1 : -1;
        for (let i = 0; i < Math.abs(end - start); i++) {
            currentPos += direction;
            const coords = spaceCoordinates[currentPos];
            pawn.style.left = `${coords.x + offset + (pawnIndex * 4)}px`;
            pawn.style.top = `${coords.y + offset + (pawnIndex * 4)}px`;
            await new Promise(resolve => setTimeout(resolve, 300));
        }
        playerPositions[pawnIndex] = end;
    }

    async function rollDice() {
        rollDiceButton.disabled = true;
        const animationDuration = 1000; const intervalTime = 80;
        let animationInterval = setInterval(() => { diceElement.textContent = Math.floor(Math.random() * 6) + 1; }, intervalTime);
        diceElement.classList.add('rolling');
        await new Promise(resolve => setTimeout(resolve, animationDuration));
        clearInterval(animationInterval);
        diceElement.classList.remove('rolling');
        currentDiceRoll = Math.floor(Math.random() * 6) + 1;
        diceElement.textContent = currentDiceRoll;
        showQuestion();
    }

    function updateTurnUI() {
        const currentPlayer = players[currentPlayerIndex];
        uiPlayerName.textContent = `Jogador ${currentPlayer.player}`;
        uiPlayerName.style.color = playerColors[currentPlayerIndex];
    }

    function focusOnPawn(pawnElement) {
        const pawnRect = pawnElement.getBoundingClientRect();
        const boardRect = boardElement.getBoundingClientRect();
        const viewportRect = gameViewport.getBoundingClientRect();
        const pawnCenterX = pawnRect.left - boardRect.left + (pawnRect.width / 2);
        const pawnCenterY = pawnRect.top - boardRect.top + (pawnRect.height / 2);
        const translateX = (viewportRect.width / 2) - pawnCenterX;
        const translateY = (viewportRect.height / 2) - pawnCenterY;
        boardTranslateX = translateX;
        boardTranslateY = translateY;
        boardElement.style.transition = 'transform 1.5s ease-in-out';
        boardElement.style.transform = `translate(${boardTranslateX}px, ${translateY}px)`;
    }

    gameViewport.addEventListener('mousedown', (e) => {
        isPanning = true; startX = e.clientX; startY = e.clientY;
        startTranslateX = boardTranslateX; startTranslateY = boardTranslateY;
        gameViewport.classList.add('panning');
        boardElement.style.transition = 'none';
    });

    gameViewport.addEventListener('mouseup', () => { isPanning = false; gameViewport.classList.remove('panning'); });
    gameViewport.addEventListener('mouseleave', () => { isPanning = false; gameViewport.classList.remove('panning'); });

    gameViewport.addEventListener('mousemove', (e) => {
        if (!isPanning) return;
        e.preventDefault();
        const dx = e.clientX - startX; const dy = e.clientY - startY;
        boardTranslateX = startTranslateX + dx; boardTranslateY = startTranslateY + dy;
        boardElement.style.transform = `translate(${boardTranslateX}px, ${boardTranslateY}px)`;
    });

    rollDiceButton.addEventListener('click', rollDice);
    confirmAnswerButton.addEventListener('click', handleAnswer);
    
    initGame();
});