document.addEventListener('DOMContentLoaded', () => {
    const playButton = document.getElementById('playButton');

    playButton.addEventListener('click', () => {
    // alert('Preparando o tabuleiro... (esta ação levará você para a próxima tela)'); // Linha antiga
    window.location.href = 'players.html'; // Nova linha para redirecionar
});

    // Adiciona os elementos dos rostos dos cientistas dinamicamente
    const scientistData = [
        { id: 'scientist1', top: '15%', left: '5%', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Christian_Huygens_cropped.jpg', neonColor: '255,0,255' }, // Huygens
        { id: 'scientist2', bottom: '10%', right: '8%', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/87/James_Clerk_Maxwell.jpg', neonColor: '138,43,226' }, // Maxwell
        { id: 'scientist3', top: '5%', right: '20%', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Isaac_Newton_family_portrait.jpg/800px-Isaac_Newton_family_portrait.jpg', neonColor: '255,255,0' }, // Newton
        { id: 'scientist4', bottom: '20%', left: '25%', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Thomas_Young_portrait.jpg', neonColor: '0,255,255' }  // Thomas Young
        // Você pode adicionar mais cientistas aqui
    ];

    const body = document.body;
    scientistData.forEach(data => {
        const div = document.createElement('div');
        div.id = data.id;
        div.classList.add('scientist-face');
        if (data.top) div.style.top = data.top;
        if (data.bottom) div.style.bottom = data.bottom;
        if (data.left) div.style.left = data.left;
        if (data.right) div.style.right = data.right;
        div.style.backgroundImage = `url('${data.imageUrl}')`;
        div.style.setProperty('--neon-color', data.neonColor);
        body.appendChild(div);
    });

    // Gerar mais ondas de fundo aleatoriamente
    function createRandomWave() {
        const wave = document.createElement('div');
        wave.classList.add('random-wave');
        document.querySelector('.background-waves').appendChild(wave);

        // Atributos aleatórios para cada onda
        const size = Math.random() * 300 + 100; // 100px a 400px
        const duration = Math.random() * 30 + 15; // 15s a 45s
        const delay = Math.random() * -duration; // Começar em diferentes estágios da animação
        const opacity = Math.random() * 0.5 + 0.3; // 0.3 a 0.8
        const blur = Math.random() * 20 + 5; // 5px a 25px
        const startX = Math.random() * window.innerWidth * 1.5 - window.innerWidth * 0.25; // Começa fora da tela
        const startY = Math.random() * window.innerHeight * 1.5 - window.innerHeight * 0.25; // Começa fora da tela
        const endX = Math.random() * window.innerWidth * 1.5 - window.innerWidth * 0.25; // Termina fora da tela
        const endY = Math.random() * window.innerHeight * 1.5 - window.innerHeight * 0.25; // Termina fora da tela
        const colors = ['255,0,255', '138,43,226', '0,255,255']; // Rosa, Roxo, Ciano
        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        wave.style.setProperty('--size', `${size}px`);
        wave.style.setProperty('--duration', `${duration}s`);
        wave.style.setProperty('--delay', `${delay}s`);
        wave.style.setProperty('--opacity', opacity);
        wave.style.setProperty('--blur', `${blur}px`);
        wave.style.setProperty('--start-x', `${startX}px`);
        wave.style.setProperty('--start-y', `${startY}px`);
        wave.style.setProperty('--end-x', `${endX}px`);
        wave.style.setProperty('--end-y', `${endY}px`);
        wave.style.setProperty('--wave-color', randomColor);

        // Remove a onda após a animação para otimização
        wave.addEventListener('animationend', () => {
            wave.remove();
        });
    }

    // Estilos para as ondas aleatórias
    const styleSheet = document.styleSheets[0];
    styleSheet.insertRule(`
        .random-wave {
            position: absolute;
            background: radial-gradient(circle, rgba(var(--wave-color), 0.3) 10%, transparent 70%);
            animation: randomWaveMovement var(--duration) linear var(--delay) infinite;
            border-radius: 50%;
            opacity: var(--opacity);
            width: var(--size);
            height: var(--size);
            filter: blur(var(--blur));
            left: var(--start-x);
            top: var(--start-y);
        }
    `, 0);

    styleSheet.insertRule(`
        @keyframes randomWaveMovement {
            0% { transform: translate(0, 0) scale(0.8); opacity: var(--opacity); }
            50% { transform: translate(calc(var(--end-x) - var(--start-x)), calc(var(--end-y) - var(--start-y))) scale(1.2); opacity: calc(var(--opacity) * 0.7); }
            100% { transform: translate(calc(var(--end-x) - var(--start-x)), calc(var(--end-y) - var(--start-y))) scale(0.8); opacity: var(--opacity); }
        }
    `, 0);


    // Cria um certo número de ondas no início e continua criando novas
    const numberOfInitialWaves = 10;
    for (let i = 0; i < numberOfInitialWaves; i++) {
        createRandomWave();
    }
    setInterval(createRandomWave, 3000); // Cria uma nova onda a cada 3 segundos
});