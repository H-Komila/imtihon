 document.addEventListener('DOMContentLoaded', function() {
            const bars = document.querySelector('.bars');
            const mobileMenu = document.querySelector('.mobile-menu');
            const closeMenu = document.querySelector('.close-menu');
            
            bars.addEventListener('click', function() {
                this.classList.toggle('active');
                mobileMenu.classList.toggle('active');
                document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
            });
            
            closeMenu.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
                bars.classList.remove('active');
                document.body.style.overflow = '';
            });
            
            
            const mobileLinks = document.querySelectorAll('.mobile-menu__link');
            mobileLinks.forEach(link => {
                link.addEventListener('click', function() {
                    mobileMenu.classList.remove('active');
                    bars.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });
        });