document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('matrixCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789<>/{}[]=$#@!%&*+;:';
    const fontSize = 15;
    let columns = Math.floor(canvas.width / fontSize);
    let drops = Array(columns).fill(1);

    function drawMatrix() {
       
        ctx.fillStyle = 'rgba(2, 6, 23, 0.25)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `bold ${fontSize}px monospace`;

        columns = Math.floor(canvas.width / fontSize);
        if (drops.length !== columns) {
            drops = Array(columns).fill(1);
        }

        for (let i = 0; i < drops.length; i++) {
            const text = chars.charAt(Math.floor(Math.random() * chars.length));
            const x = i * fontSize;
            const y = drops[i] * fontSize;

            const isLead = Math.random() > 0.85;
            ctx.fillStyle = isLead ? '#ffffff' : '#10b981';

            ctx.fillText(text, x, y);

            if (y > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    setInterval(drawMatrix, 60);

    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    
    document.documentElement.classList.add('no-smooth');
    window.scrollTo(0, 0);
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.documentElement.classList.remove('no-smooth');
        }, 100);
    });

    lucide.createIcons();

    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });

    const texts = [
        "Web Developer",
        "Laravel Developer",
        "Full Stack Developer",
        "Fresh Graduate"
    ];
    let count = 0;
    let index = 0;
    let isDeleting = false;

    function typeEffect() {
        const current = texts[count % texts.length];
        
        if (isDeleting) {
            index--;
        } else {
            index++;
        }

        document.getElementById("typing").textContent = current.substring(0, index);

        let typeSpeed = isDeleting ? 60 : 120;

        if (!isDeleting && index === current.length) {
            typeSpeed = 1800;
            isDeleting = true;
        } else if (isDeleting && index === 0) {
            isDeleting = false;
            count++;
            typeSpeed = 400;
        }

        setTimeout(typeEffect, typeSpeed);
    }

    typeEffect();

    const fadeObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".fade-up").forEach(el => fadeObserver.observe(el));

    const skillsObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll(".skill-bar").forEach(bar => {
                    bar.style.transition = "width 1.5s ease";
                    bar.style.width = bar.dataset.width;
                });
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    const skillsSection = document.querySelector("#skills");
    if (skillsSection) skillsObserver.observe(skillsSection);

    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
        } else {
            backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
        }
    });
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});