/*=============== SHOW & CLOSE MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Show menu */
if(navToggle){
   navToggle.addEventListener('click', () =>{
      navMenu.classList.add('show-menu')
   })
}

/* Hide menu */
if(navClose){
   navClose.addEventListener('click', () =>{
      navMenu.classList.remove('show-menu')
   })
}

/*=============== REMOVE MOBILE MENU ===============*/
const navLink = document.querySelectorAll('.nav__link, .nav__contact')

const linkAction = () =>{
   const navMenu = document.getElementById('nav-menu')
   // When we click on each nav__link, we remove the show-menu class
   navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== HOME TEXT CIRCULAR ===============*/
const homeText = document.getElementById('home__text');

const letters = homeText.textContent.trim().split('');

const angleStep = 360 / letters.length;

homeText.textContent = '';

letters.forEach((char, i) => {

    const span = document.createElement('span');

    span.textContent = char;

    span.style.transform = `rotate(${i * angleStep}deg)`;

    homeText.appendChild(span);

});
/*=============== HOME TYPED JS ===============*/
const typedHome = new Typed('#home-typed', {
   strings: ['Freelancer', 'Webdeveloper', 'SEO Specialist'],
   //Strings: ['Freelancer', 'Webdeveloper', 'SEO Specialist'],
   typeSpeed: 50,
   backSpeed: 30,
   backDelay: 2000,
   loop: true
});

/*=============== CHANGE HEADER STYLES ===============*/
const scrollHeader = () => {
   const header = document.getElementById('header')

   if (window.scrollY >= 50) {
      header.classList.add('scroll-header')
   } else {
      header.classList.remove('scroll-header')
   }
}

window.addEventListener('scroll', scrollHeader)

// /*=============== SWIPER WORK ===============*/ 
const swiperWork = new Swiper('.work__swiper', {
   loop: true,

   slidesPerView: 'auto',
   spaceBetween: 24,
   grabCursor: true,
   speed: 600,

   autoplay: {
      delay: 1000,
      disableOnInteraction: false,
   },

   pagination: {
      el: '.swiper-pagination',
      clickable: true,
   },
});


/*=============== SERVICES ACCORDION ===============*/ 
const servicesCards = document.querySelectorAll('.services__card'),
      servicesButtons = document.querySelectorAll('.services__button')

servicesButtons.forEach(button => {
   button.addEventListener('click', () => {
      const currentCard = button.closest('.services__card'),
            isOpen = currentCard.classList.contains('services-open')
      servicesCards.forEach(card => {
         card.classList.replace('services-open','services-close')
      })
      if(!isOpen){
         currentCard.classList.replace('services-close','services-open')
      }


   })
})     

/*=============== TESTIMONIALS OF DUPLICATE CARDS ===============*/ 
const tracks = document.querySelectorAll('.testimonials__content')

tracks.forEach(track => {
   const cards = [...track.children]
   for(const card of cards){
      track.appendChild(card.cloneNode(true))
   }
})




/*=============== CONTACT EMAIL JS ===============*/
const contactForm = document.getElementById('contact-form')
const contactMessage = document.getElementById('contact-message')

const sendEmail = async (e) => {
   e.preventDefault()

   try {
      await emailjs.sendForm(
         'service_49d7v9j',
         'template_vh96ps8',
         '#contact-form',
         'WPCb6poCouWI2F58K'
      )

      contactMessage.textContent = 'Message sent successfully ✅'

      contactForm.reset()

   } catch (error) {
      contactMessage.textContent = 'Message not sent (service error) ❌'
      console.log(error)

   } finally {
      setTimeout(() => {
         contactMessage.textContent = ''
      }, 5000)
   }
}

if (contactForm) {
   contactForm.addEventListener('submit', sendEmail)
}



/*=============== SHOW SCROLL UP ===============*/ 

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__menu a');

const scrollActive = () => {
   const scrollY = window.scrollY;

   // Remove active class from all links
   navLinks.forEach(link => {
      link.classList.remove('active-link');
   });

   // Find current section
   sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionBottom = sectionTop + section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionBottom) {

         const activeLink = document.querySelector(
            `.nav__menu a[href="#${sectionId}"]`
         );

         if (activeLink) {
            activeLink.classList.add('active-link');
         }
      }
   });
};

window.addEventListener('scroll', scrollActive);
scrollActive();

/*=============== CUSTOM CURSOR ===============*/

const cursor = document.querySelector('.cursor')

document.addEventListener('mousemove', (e) => {

   cursor.style.left = `${e.clientX}px`
   cursor.style.top = `${e.clientY}px`

})


/*=============== HIDE CURSOR ON LINKS ===============*/

const links = document.querySelectorAll('a')

links.forEach(link => {

   link.addEventListener('mouseenter', () => {
      cursor.classList.add('hide-cursor')
   })

   link.addEventListener('mouseleave', () => {
      cursor.classList.remove('hide-cursor')
   })

})

/*=============== SCROLLREVEAL ANIMATION ===============*/
const sr = ScrollReveal({
   origin: 'bottom',
   distance: '60px',
   duration: 1500,
   delay:400,
   easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
   mobile: true
})
sr.reveal(' .home__subtitle')
sr.reveal(' .home__title', {delay:500})
sr.reveal(' .home__description', {delay:600})
sr.reveal(' .home__box-1', {delay: 1200, rotate:{z: -20}})
sr.reveal(' .home__box-2', {delay: 1300, rotate:{z: -30}})
sr.reveal(' .home__box-3', {delay: 1400, rotate:{z: -40}})
sr.reveal(' .home__img', {delay: 1000, distance : '-60px'})
sr.reveal(' .home__circle', {delay: 1500, distance : '-100px'})

sr.reveal(' .about__title')
sr.reveal(' .about__description', {delay:600})
sr.reveal(' .about__button', {delay:900})
sr.reveal(' .work__swiper')
sr.reveal(' .services__card:nth-child(odd)', {interval: 70, origin: 'left', distance: '100px'})
sr.reveal(' .services__card:nth-child(even)', {interval: 70, origin: 'right', distance: '100px'})

sr.reveal(' .skills__description')
sr.reveal(' .skills__card', {delay:450, interval: 50})
sr.reveal(' .skills__profession', {delay:500})
sr.reveal(' .skills__list', {delay: 550, interval: 0})

sr.reveal(' .testimonials__container')
// sr.reveal(' .contact__form')
// sr.reveal(' .contact__link', {delay: 600, interval: 200})
// sr.reveal(' .footer__container', {delay: 300, interval: 100})
 /*=============== CONTACT ===============*/
sr.reveal('.contact__form', {
   delay: 30,
   duration: 1000
})

sr.reveal('.contact__link', {
   delay: 30,
   interval: 20,
   duration: 1000
})


/*=============== FOOTER ===============*/
//  sr.reveal('.footer__container', {
//    origin: 'bottom',
//     delay: 200,
//     distance: '60px',
//    //  interval: 10,
//     duration: 800
//  })