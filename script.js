// Attendi che il DOM sia completamente caricato prima di eseguire lo script.
// Questo assicura che tutti gli elementi HTML siano disponibili per la manipolazione.
document.addEventListener('DOMContentLoaded', () => {

    // Seleziona tutti i pulsanti che hanno la classe CSS '.expand-btn'.
    // querySelectorAll restituisce una NodeList di tutti gli elementi corrispondenti.
    const expandButtons = document.querySelectorAll('.expand-btn');

    // Itera su ogni pulsante trovato nella NodeList.
    // Per ogni pulsante, aggiungiamo un gestore di eventi per il 'click'.
    expandButtons.forEach(button => {
        button.addEventListener('click', () => {
            const clickedCard = button.closest('.destination-card');
            const details = clickedCard.querySelector('.card-details');
            const isVisible = details.style.display === 'block';

            // Chiudi tutte le altre card prima di aprirne una nuova
            document.querySelectorAll('.destination-card').forEach(card => {
                if (card !== clickedCard) {
                    card.querySelector('.card-details').style.display = 'none';
                    card.querySelector('.expand-btn').textContent = 'Mostra Dettagli';
                    card.classList.remove('expanded', 'fullscreen');
                }
            });

            if (isVisible) {
                // Nascondi i dettagli della card cliccata
                details.style.display = 'none';
                button.textContent = 'Mostra Dettagli';
                clickedCard.classList.remove('expanded', 'fullscreen');
                document.body.classList.remove('fullscreen-active');
            } else {
                // Mostra i dettagli della card cliccata
                details.style.display = 'block';
                button.textContent = 'Nascondi Dettagli';
                clickedCard.classList.add('expanded', 'fullscreen');
                document.body.classList.add('fullscreen-active');
            }
        });
    });
});