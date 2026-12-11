let layouts = document.querySelector('.layouts');

if (!layouts) {
    document.body.classList.add('inner-page');
    const switcher = document.createElement('template');
    switcher.innerHTML = `
        <fieldset class="layouts inner-layouts">
            <legend>表示スタイル</legend>
            <label><input type="radio" name="layout" value="standard" checked>貪</label>
            <label><input type="radio" name="layout" value="retro">瞋</label>
            <label><input type="radio" name="layout" value="modern">痴</label>
        </fieldset>
    `;
    layouts = switcher.content.firstElementChild;
    const header = document.querySelector('.wrapper > header');
    if (header) {
        header.before(layouts);
    } else {
        document.body.prepend(layouts);
    }
}

const options = [...layouts.querySelectorAll('input')];

function selectLayout(name) {
    const option = options.find(input => input.value === name) || options[0];
    option.checked = true;
    document.body.dataset.layout = option.value;
}

function restoreLayout() {
    try {
        selectLayout(localStorage.getItem('home-layout'));
    } catch {
        // Keep the current selection if browser storage is unavailable.
    }
}

selectLayout('standard');
restoreLayout();
layouts.hidden = false;
window.addEventListener('pageshow', restoreLayout);
window.addEventListener('storage', event => {
    if (event.key === 'home-layout' || event.key === null) {
        restoreLayout();
    }
});

layouts.addEventListener('change', event => {
    selectLayout(event.target.value);
    try {
        localStorage.setItem('home-layout', event.target.value);
    } catch {
        // The selection still applies for the current page.
    }
});

const diaryIndex = document.querySelector('.monthly-diary .diary-reading .toc');
if (diaryIndex) {
    const desktop = window.matchMedia('(min-width: 761px)');
    let narrowIndexOpen = diaryIndex.open;
    let usingDesktopIndex = false;

    const updateDiaryIndex = () => {
        const showDesktopIndex = desktop.matches && document.body.dataset.layout === 'modern';
        if (showDesktopIndex === usingDesktopIndex) return;
        if (showDesktopIndex) narrowIndexOpen = diaryIndex.open;
        diaryIndex.open = showDesktopIndex || narrowIndexOpen;
        usingDesktopIndex = showDesktopIndex;
    };

    new MutationObserver(updateDiaryIndex).observe(document.body, {
        attributes: true, attributeFilter: ['data-layout'],
    });
    desktop.addEventListener('change', updateDiaryIndex);
    updateDiaryIndex();
}
