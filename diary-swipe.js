(() => {
    const previousMonth = document.querySelector('a[rel="prev"]');
    const nextMonth = document.querySelector('a[rel="next"]');
    let start;

    document.addEventListener('touchstart', (event) => {
        start = event.touches.length === 1 ? event.touches[0] : undefined;
    }, { passive: true });

    document.addEventListener('touchcancel', () => {
        start = undefined;
    }, { passive: true });

    document.addEventListener('touchend', (event) => {
        const origin = start;
        start = undefined;
        const end = event.changedTouches[0];
        if (!origin || event.touches.length || end.identifier !== origin.identifier ||
            window.getSelection()?.toString() || window.visualViewport?.scale > 1) {
            return;
        }

        const horizontal = end.clientX - origin.clientX;
        const vertical = end.clientY - origin.clientY;
        if (Math.abs(horizontal) < 60 || Math.abs(horizontal) < 2 * Math.abs(vertical)) {
            return;
        }

        const month = horizontal > 0 ? previousMonth : nextMonth;
        if (month) {
            window.location.assign(month.href);
        }
    }, { passive: true });
})();
