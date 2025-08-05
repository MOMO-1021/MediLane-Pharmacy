document.addEventListener('DOMContentLoaded',function(){
    const mobileToggle = document.querySelector('#mobile-toggle');
    const headerNav = document.querySelector('.header__nav');
    if(mobileToggle && headerNav) {
        mobileToggle.addEventListener('click',()=>{
            headerNav.classList.toggle('header__nav--active');
        })
    }
    
    // Product Category Filtering
    const categoryButtons = document.querySelectorAll('.products__btn');
    const productCards = document.querySelectorAll('.products__card');
    if(categoryButtons.length > 0 && productCards.length > 0) {
        categoryButtons.forEach(button => {
            button.addEventListener('click',function(){
                // Remove Active class from all buttons
                categoryButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                const filter = this.textContent;
                productCards.forEach(card => {
                    const category = card.querySelector('.products__category').textContent;
                    if(filter === 'All' || category === filter){
                        card.style.display = 'block';
                    }else{
                        card.style.display = 'none';
                    }
                })
            })
        })
    }
    // Wishlist Toggle
    const heartIcons = document.querySelectorAll('.products__heart');
    if(heartIcons.length > 0) {
        heartIcons.forEach(icon => {
            icon.addEventListener('click',function(){
                this.classList.toggle('far');
                this.classList.toggle('fas');
                this.classList.toggle('products__heart--active');
            })
        })
    }
    // Testimonial Slider Navigation
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const dotContainer = document.querySelector('.dots');
    let currentSlide = 0;
    const maxSlides = slides.length - 1;
    
    // Functions for the Testimonial Slider
    const gotoSlide = function(slide) {
        slides.forEach((s,i) => {
            s.style.transform = `translateX(${100 * (i - slide)}%)`;
            // The slider works using absolute positioning and CSS transforms:--

            // All slides are absolutely positioned within the container
            // By default, they stack on top of each other
            // We use translateX() to position them horizontally
            // The container has overflow: hidden to hide slides outside its view
            // The transformation formula: translateX(${100 * (i - slide)}%)
            
            // ** This moves each slide horizontally based on its position relative to the current slide.
        })
    }
    const init = function(){
        gotoSlide(0);
        createDots();
        activateDot(0);
    }
    const nextSlide = function(){
        if(currentSlide === maxSlides){
            currentSlide = 0;
        }else {
            currentSlide++;
        }
        gotoSlide(currentSlide);
        activateDot(currentSlide);
    };
    const prevSlide = function(){
        if(currentSlide === 0){
            currentSlide = maxSlides;
        }else {
            currentSlide--;
        }
        gotoSlide(currentSlide);
        activateDot(currentSlide);
    };
    const createDots = function() {
        slides.forEach(function(_,i){
            dotContainer.insertAdjacentHTML('beforeend',`<button class="dots__dot" data-slide="${i}"></button>`)
        })
    }
    const activateDot = function(slide) {
        document.querySelectorAll('.dots__dot').forEach(dot => dot.classList.remove('dots__dot--active'));
        document.querySelector(`.dots__dot[data-slide = "${slide}"]`).classList.add('dots__dot--active');
    }
    document.addEventListener('keydown',function(e){
        if(e.key === 'ArrowRight') nextSlide();
        e.key === 'ArrowLeft' && prevSlide();
    })

    // Using Event Delegation for the Testimonial Slider
    dotContainer.addEventListener('click',function(e){
        if(e.target.classList.contains('dots__dot')) {
            currentSlide = e.target.dataset.slide;
            e.target.classList.add('dots__dot--active');
            gotoSlide(currentSlide);
            activateDot(currentSlide);
        }
    })
    init();

    // Contact Form Submission
    const contactForm = document.querySelector('#contact__form');
    if(contactForm) {
        contactForm.addEventListener('submit',function(e){
            e.preventDefault();
            const name = document.querySelector('#name');
            const email = document.querySelector('#email');
            const phone = document.querySelector('#phone');
            const message = document.querySelector('#message');
            if(!name.value || !email.value || !phone.value || !message.value){
                alert('Please fill in all fields');
                return;
            }
            // Simple email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(!emailRegex.test(email.value)){
                alert('Please enter a valid email address');
                return;
            }
            // If validation passes, simulate sending
            alert('Thank you for your message! We will get back to you soon. ☺️☺️');
            contactForm.reset(); // Clear the form after submission.
        })
    }
    // Add to Cart Button Interaction
    const addToCartButtons = document.querySelectorAll('.products__addCart');
    if(addToCartButtons.length > 0){
        addToCartButtons.forEach(button => {
            button.addEventListener('click',function(){
                // Get Product Name
                const productName = this.closest('.products__card').querySelector('.products__name').textContent;
                alert(`Added ${productName} to the Cart!`);
                // Update Cart Count(Requires logic to manage actual count)
                const cartCountElement = document.querySelector('.header__cartCount');
                if(cartCountElement){
                    let count = parseInt(cartCountElement.textContent) || 0;
                    count++;
                    cartCountElement.textContent = count;
                }
            })
        })
    }
    // Smooth Page Navigation using Event Delegation
    const smoothScroller = function(e){
        e.preventDefault();
        // When you click on an anchor (<a>) tag (or any clickable element inside .nav__links), the browser's default behavior is:
        // If it's an <a href="#section"> link, it will jump abruptly to the target section (without smooth scrolling).
        // If it's a regular link (<a href="page.html">), it will navigate to the new page.
        const id = e.target.getAttribute('href');
        console.log('Scrolling to:', id);
        document.querySelector(id).scrollIntoView({behavior: 'smooth'});
    }
    document.querySelector('.hero__buttons').addEventListener('click',function(event){
        // --------------------------------------------------------------------------------
        // Matching Strategy to make sure that only the links are selected
        if(event.target.classList.contains('hero__btn')){
            smoothScroller(event);
        }
    })
    
    // Reveal Sections as we scroll
    const allSections = document.querySelectorAll('.section');
    const revealSection = function(entries,observer){
        entries.forEach(entry => {
            if(!entry.isIntersecting) return;
            else entry.target.classList.remove('section--hidden');
            observer.unobserve(entry.target);
        })
    }
    const sectionObserver = new IntersectionObserver(revealSection,{
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    })
    allSections.forEach(function(section){
        const rect = section.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        const isTopVisible = rect.top >= 0 && rect.top <= windowHeight;
         if (!isTopVisible) {
             section.classList.add('section--hidden');
             sectionObserver.observe(section);
        }
    })
})
