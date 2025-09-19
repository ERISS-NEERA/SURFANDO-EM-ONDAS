document.addEventListener('DOMContentLoaded', () => {
    const proceedButton = document.getElementById('proceedButton');
    const playerCountSelect = document.getElementById('playerCountSelect');

    proceedButton.addEventListener('click', () => {
        const playerCount = playerCountSelect.value;
        // Passamos a quantidade de jogadores para a próxima página usando um parâmetro na URL
        window.location.href = `customize.html?players=${playerCount}`;
    });
});