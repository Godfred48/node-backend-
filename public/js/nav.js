document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');

    if (!toggle || !menu) return;

    //function to open toogle when clicked 
    const setOpen = (open) => {
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
    };

    // open or close when the button is pressed
    toggle.addEventListener('click', () => {
        setOpen(!menu.classList.contains('open'));
    });

    // close with the Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') setOpen(false);
    });

    // reset when the window grows past the mobile breakpoint
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) setOpen(false);
    });
});