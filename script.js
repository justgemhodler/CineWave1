document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.querySelector('.search-container input');
    const movieCards = document.querySelectorAll('.movie-card');
    const catChips = document.querySelectorAll('.cat-chip');

    // Search Filtering
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();

        movieCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const genre = card.querySelector('.movie-meta span').textContent.toLowerCase();

            if (title.includes(searchTerm) || genre.includes(searchTerm)) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    });

    // Category Filtering
    catChips.forEach(chip => {
        chip.addEventListener('click', () => {
            // Update active state
            catChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            const category = chip.textContent.toLowerCase();

            movieCards.forEach(card => {
                const genre = card.querySelector('.movie-meta span').textContent.toLowerCase();

                if (category === 'all' || genre.includes(category)) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
});

// Add fade in animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);
