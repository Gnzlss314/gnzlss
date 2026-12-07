const layouts = document.querySelector('.layouts');
const options = [...layouts.querySelectorAll('input')];

function selectLayout(name) {
    const option = options.find(input => input.value === name) || options[0];
    option.checked = true;
    document.body.dataset.layout = option.value;
}

let savedLayout;
try {
    savedLayout = localStorage.getItem('home-layout');
} catch {
    // The controls remain usable when browser storage is unavailable.
}
selectLayout(savedLayout);
layouts.hidden = false;

layouts.addEventListener('change', event => {
    selectLayout(event.target.value);
    try {
        localStorage.setItem('home-layout', event.target.value);
    } catch {
        // The selection still applies for the current page.
    }
});
