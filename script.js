document.addEventListener('DOMContentLoaded', function () {
    // Select the content boxes directly for the animation
    const timelineItems = document.querySelectorAll('#timeline-container section > div:nth-of-type(1), #timeline-container section > div:nth-of-type(3)');

    const isInViewport = el => {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + 150 &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    };

    const runOnScroll = () => {
        timelineItems.forEach(item => {
            if (isInViewport(item)) {
                // Add 'visible' class to trigger the CSS transition
                item.classList.add('visible');
            }
        });
    };

    // Initial check
    runOnScroll();

    // Run on scroll
    window.addEventListener('scroll', runOnScroll);
    
});

