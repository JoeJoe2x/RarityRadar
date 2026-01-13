// ====================
// SCROLL TO TOP ON LOAD / REFRESH
// ====================
window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
});


// ====================
// LOADING SCREEN
// ====================
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    if (!loadingScreen) return;

    setTimeout(() => {
        // Fade out loading screen
        loadingScreen.style.opacity = '0';

        setTimeout(() => {
            loadingScreen.style.display = 'none';
            document.body.classList.add('loaded');
            document.body.style.overflow = 'auto';
        }, 500);
    }, 1500);

    window.scrollTo(0, 0);
});

// ====================
// TRACKED GAMES CAROUSEL (WORKING)
// ====================
document.querySelectorAll('.tracked-carousel').forEach(carousel => {

    const viewport = carousel.querySelector('.tracked-viewport');
    const grid = carousel.querySelector('.tracked-grid');
    const items = Array.from(grid.children);

    const nextArrow = carousel.querySelector('.carousel-arrow.next');
    const backArrow = carousel.querySelector('.carousel-arrow.back');

    const cardsPerPage = 3;
    const gap = 30;
    let currentPage = 0;

    function setWidths() {
        const viewportWidth = viewport.clientWidth - 20;
        const cardWidth = (viewportWidth - gap * (cardsPerPage - 1)) / cardsPerPage;

        items.forEach(item => {
            item.style.width = `${cardWidth}px`;
            item.style.flexShrink = '0';

            // ====================
            // GAME CARD CLICK MODAL + REDIRECT
            // ====================
            const modal = document.getElementById('value-modal');
            const modalGame = document.getElementById('modal-game');

            // Map games to pages
            const gamePages = {
                "Anime Guardians": "games/anime-guardians.html",
                "Anime Vanguards": "games/anime-vanguards.html",
                "Baddies": "games/baddies.html",
                "Blox Fruits": "games/blox-fruits.html",
                "Brainrot Evolution": "games/brainrot-evolution.html",
                "Bubble Gum Simulator INFINITY": "games/bubble-gum.html",
                "Build A Zoo": "games/build-a-zoo.html",
                "Da Hood": "games/da-hood.html",
                "Escape Tsunami For Brainrots": "games/escape-tsunami-for-brainrots.html",
                "Fisch": "games/fisch.html",
                "Fish It": "games/fish-it.html",
                "Five Nights TD": "games/five-nights-td.html",
                "Five Nights TD 2": "games/five-nights-td2.html",
                "Garden Tower Defense": "games/garden-tower-defense.html",
                "Grand Piece Online": "games/grand-piece-online.html",
                "Grow A Garden": "games/grow-a-garden.html",
                "Hypershot": "games/hypershot.html",
                "Military Tycoon": "games/military-tycoon.html",
                "Murder Mystery 2": "game/murder-mystery2.html",
                "Murderers VS Sheriffs DUELS": "games/mvsd.html",
                "Pet Simulator99!": "games/petsim99.html",
                "Pickaxe Simulator!": "games/pickaxe-sim.html",
                "RIVALS": "games/rivals.html",
                "Saber Simulator": "games/saber-sim.html",
                "Steal A Brainrot": "games/steal-a-brainrot.html",
                "Tap Simulator": "games/tapsim.html",
                "Toilet Tower Defense": "games/toilet-tower-defense.html",
            };

            grid.querySelectorAll('.game-card').forEach(card => {
                card.addEventListener('click', () => {
                    const gameName = card.dataset.game;
                    modalGame.textContent = gameName;

                    // Reset modal
                    modal.classList.remove('active');
                    modal.style.display = 'flex';

                    // Force reflow for animation
                    void modal.offsetWidth;

                    // Fade in
                    modal.classList.add('active');

                    // Simulated loading time
                    setTimeout(() => {
                        modal.classList.remove('active');

                        setTimeout(() => {
                            modal.style.display = 'none';

                            // Redirect to game page
                            if (gamePages[gameName]) {
                                window.location.href = gamePages[gameName];
                            }
                        }, 450);
                    }, 3000);
                });
            });

            // Close modal if clicking background
            modal.addEventListener('click', e => {
                if (e.target === modal) {
                    modal.classList.remove('active');

                    setTimeout(() => {
                        modal.style.display = 'none';
                    }, 450);
                }
            });
        });
    }

    function maxScroll() {
        return grid.scrollWidth - viewport.clientWidth;
    }

    function showPage(page) {
        const index = Math.min(page * cardsPerPage, items.length - 1);
        let target = items[index].offsetLeft - 10;

        if (target < 0) target = 0;
        if (target > maxScroll()) target = maxScroll();

        viewport.scrollTo({
            left: target,
            behavior: 'smooth'
        });

        backArrow.style.display = target <= 0 ? 'none' : 'flex';
        nextArrow.style.display = target >= maxScroll() ? 'none' : 'flex';
    }

    setWidths();
    showPage(0);

    window.addEventListener('resize', () => {
        setWidths();
        showPage(currentPage);
    });

    nextArrow.addEventListener('click', () => {
        currentPage++;
        showPage(currentPage);
    });

    backArrow.addEventListener('click', () => {
        currentPage--;
        if (currentPage < 0) currentPage = 0;
        showPage(currentPage);
    });

    // ====================
    // NAV SEARCH (FIXED & SCOPED)
    // ====================
    const navSearch = document.querySelector('.nav-search input');

    if (navSearch) {
        navSearch.addEventListener('input', () => {
            const term = navSearch.value.toLowerCase();

            let visibleItems = items.filter(item => {
                const gameName = item
                    .querySelector('.game-card')
                    .dataset.game
                    .toLowerCase();

                const match = gameName.includes(term);
                item.style.display = match ? 'block' : 'none';
                return match;
            });

            viewport.scrollLeft = 0;
            currentPage = 0;

            backArrow.style.display = 'none';
            nextArrow.style.display =
                visibleItems.length > cardsPerPage ? 'flex' : 'none';

            if (term) {
                document
                    .getElementById('tracked')
                    .scrollIntoView({ behavior: 'smooth' });
            }

            if (!term) {
                items.forEach(item => (item.style.display = 'block'));
                setWidths();
                showPage(0);
            }
        });
    }
});

// ====================
// RESET NAV SEARCH ON PAGE SHOW
// ====================
window.addEventListener('pageshow', () => {
    const navSearch = document.querySelector('.nav-search input');

    if (navSearch) {
        // Clear the search input
        navSearch.value = '';
        navSearch.setAttribute('value', ''); // Ensures browser bfcache doesn't restore it
        navSearch.autocomplete = 'off';

        // Reset all items to visible
        items.forEach(item => (item.style.display = 'block'));

        // Reset carousel widths and scroll
        setWidths();
        currentPage = 0;
        showPage(0);

        // Reset carousel arrows
        backArrow.style.display = 'none';
        nextArrow.style.display = items.length > cardsPerPage ? 'flex' : 'none';
    }
});