document.addEventListener('DOMContentLoaded', function(){
    const toTopBtn = document.getElementById('toTop');
    const SHOW_AFTER = 500;

    function checkScroll(){
        if(window.scrollY > SHOW_AFTER){
            toTopBtn.classList.add('show');
            toTopBtn.setAttribute('aria-hidden', 'false');
        }else{
            toTopBtn.classList.remove('show');
            toTopBtn.setAttribute('aria-hidden', 'true');
        }
    }

    toTopBtn.addEventListener('click', function(){
        window.scrollTo({top: 0, behavior: 'smooth'});
    });

    checkScroll();
    window.addEventListener('scroll', checkScroll);
});