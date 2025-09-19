document.addEventListener('DOMContentLoaded', () => {
    const customizationGrid = document.getElementById('customization-grid');
    const startGameButton = document.getElementById('startGameButton');

    // Lista de cientistas para os peões
    const scientists = [
        { 
            id: 'newton', 
            name: 'Isaac Newton', 
            img: 'https://upload.wikimedia.org/wikipedia/commons/3/39/GodfreyKneller-IsaacNewton-1689.jpg' 
        },
        { 
            id: 'einstein', 
            name: 'Albert Einstein', 
            img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Albert_Einstein_Head.jpg/800px-Albert_Einstein_Head.jpg' 
        },
        { 
            id: 'curie', 
            name: 'Marie Curie', 
            img: 'images/curie.jpg' // CAMINHO LOCAL
        },
        { 
            id: 'galileo', 
            name: 'Galileo Galilei', 
            img: 'images/galileo.jpg' // CAMINHO LOCAL
        },
        { 
            id: 'tesla', 
            name: 'Nikola Tesla', 
            img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/N.Tesla.JPG/800px-N.Tesla.JPG' 
        },
        { 
            id: 'maxwell', 
            name: 'James Clerk Maxwell', 
            img: 'images/maxwell.jpg' // CAMINHO LOCAL
        },
        { 
            id: 'huygens', 
            name: 'Christiaan Huygens', 
            img: 'images/huygens.jpg' // CAMINHO LOCAL
        },
        { 
            id: 'faraday', 
            name: 'Michael Faraday', 
            img: 'images/faraday.jpg' // CAMINHO LOCAL
        },
        { 
            id: 'planck', 
            name: 'Max Planck', 
            img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Max_Planck_%281858-1947%29.jpg/800px-Max_Planck_%281858-1947%29.jpg' 
        },
        { 
            id: 'bohr', 
            name: 'Niels Bohr', 
            img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Niels_Bohr.jpg/800px-Niels_Bohr.jpg' 
        }
    ];

    // Pega o número de jogadores da URL
    const urlParams = new URLSearchParams(window.location.search);
    const playerCount = parseInt(urlParams.get('players')) || 2; // Padrão de 2 jogadores

    let selections = {}; // Objeto para guardar as seleções: { player1: 'newton', player2: 'curie' }

    // Gera as seções de personalização para cada jogador
    for (let i = 1; i <= playerCount; i++) {
        const playerBox = document.createElement('div');
        playerBox.classList.add('player-selection-box');
        playerBox.innerHTML = `<h3>Jogador ${i}</h3>`;

        const pawnsContainer = document.createElement('div');
        pawnsContainer.classList.add('pawns-container');

        scientists.forEach(scientist => {
            const pawn = document.createElement('div');
            pawn.classList.add('pawn-option');
            pawn.dataset.scientistId = scientist.id;
            pawn.style.backgroundImage = `url('${scientist.img}')`;
            pawn.title = scientist.name; // Mostra o nome ao passar o mouse

            pawn.addEventListener('click', () => handlePawnSelection(i, scientist.id, pawn));
            pawnsContainer.appendChild(pawn);
        });

        playerBox.appendChild(pawnsContainer);
        customizationGrid.appendChild(playerBox);
    }
    
    function handlePawnSelection(playerId, scientistId, selectedPawn) {
        // Verifica se o cientista já foi escolhido por outro jogador
        const isAlreadyTaken = Object.values(selections).includes(scientistId);

        if (isAlreadyTaken && selections[`player${playerId}`] !== scientistId) {
            alert('Este cientista já foi selecionado por outro jogador!');
            return;
        }

        // Atualiza a seleção do jogador
        selections[`player${playerId}`] = scientistId;

        // Atualiza o visual de todos os peões
        updatePawnVisuals();
    }
    
    function updatePawnVisuals() {
        const allPawns = document.querySelectorAll('.pawn-option');
        const selectedScientists = Object.values(selections);
    
        allPawns.forEach(pawn => {
            const scientistId = pawn.dataset.scientistId;
            const playerBox = pawn.closest('.player-selection-box');
            // Adicionado um 'if' para evitar erro caso o peão não esteja em uma caixa
            if (playerBox) { 
                const playerHeader = playerBox.querySelector('h3').innerText;
                const playerId = `player${playerHeader.split(' ')[1]}`;
        
                // Reseta estilos
                pawn.classList.remove('selected', 'disabled');
        
                if (selections[playerId] === scientistId) {
                    // Marca como selecionado para o jogador atual
                    pawn.classList.add('selected');
                } else if (selectedScientists.includes(scientistId)) {
                    // Marca como desabilitado se outro jogador escolheu
                    pawn.classList.add('disabled');
                }
            }
        });
    }

    // ================================================================= //
    // CORREÇÃO: MOVIDO PARA DENTRO DO 'DOMContentLoaded'                //
    // ================================================================= //
    startGameButton.addEventListener('click', () => {
        if (Object.keys(selections).length < playerCount) {
            alert('Todos os jogadores precisam escolher um cientista!');
            return;
        }

        // Prepara os dados dos jogadores para salvar
        const playersData = [];
        for (let i = 1; i <= playerCount; i++) {
            const playerId = `player${i}`;
            const scientistId = selections[playerId];
            const scientistData = scientists.find(s => s.id === scientistId);
            playersData.push({
                player: i,
                scientist: scientistData
            });
        }

        // Salva os dados no localStorage para que a próxima página possa acessá-los
        localStorage.setItem('surfandoEmOndasPlayers', JSON.stringify(playersData));

        // Redireciona para a página do tabuleiro
        window.location.href = 'board.html';
    });

}); // <-- ESTE É O FECHAMENTO DO 'DOMContentLoaded'