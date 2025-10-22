// main.js
// Services section interactivity
document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.services-nav li');
  const detailImage = document.querySelector('.detail-image img');
  const detailTitle = document.querySelector('.detail-text h3');
  const detailDesc = document.querySelector('.detail-text p');

  const servicesData = {
    'ai-ml': {
      img: 'assets/img/services-1.jpg',
      alt: 'AI & ML illustration',
      title: 'AI & ML',
      desc: 'We help you build complex automations. Empower machines to see, understand, and analyze the world, driving smarter decisions through advanced predictive algorithms.'
    },
    'custom-software': {
      img: 'assets/img/services-2.jpg',
      alt: 'Custom software illustration',
      title: 'Custom Software',
      desc: 'Tailored software solutions designed to fit your unique business processes, ensuring scalability and maintainability.'
    },
    'mobile-app': {
      img: 'assets/img/services-3.jpg',
      alt: 'Mobile app illustration',
      title: 'Mobile App',
      desc: 'Native and cross-platform mobile applications that provide seamless user experiences on both iOS and Android.'
    },
    'web-app': {
      img: 'assets/img/services-4.jpg',
      alt: 'Web application illustration',
      title: 'Web App',
      desc: 'Responsive, high-performance web applications that adapt to any device, powered by modern frameworks.'
    },
    'design': {
      img: 'assets/img/services-5.jpg',
      alt: 'Design illustration',
      title: 'Design',
      desc: 'User-centric UI/UX design that balances aesthetics and usability to drive engagement and conversions.'
    },
    'cloud-migration': {
      img: 'assets/img/services-6.jpg',
      alt: 'Cloud migration illustration',
      title: 'Cloud Migration',
      desc: 'Smooth migration of your infrastructure and applications to the cloud, reducing cost and improving reliability.'
    },
    'crm': {
      img: 'assets/img/services-7.jpg',
      alt: 'CRM services illustration',
      title: 'CRM Services',
      desc: 'Fully integrated CRM solutions that help you manage customer relationships and sales pipelines efficiently.'
    },
    'qa-testing': {
      img: 'assets/img/services-8.jpg',
      alt: 'QA & Testing illustration',
      title: 'QA & Testing',
      desc: 'Comprehensive testing services—manual and automated—to ensure your software is bug-free and performant.'
    },
    'game-dev': {
      img: 'assets/img/services-9.jpg',
      alt: 'Game development illustration',
      title: 'Game Development',
      desc: 'End-to-end game development, from concept art to deployment, across mobile, desktop, and consoles.'
    },
    'iot': {
      img: 'assets/img/services-10.jpg',
      alt: 'IoT development illustration',
      title: 'IoT Development',
      desc: 'Building connected devices and platforms that collect data, automate tasks, and integrate with cloud services.'
    },
    'smart-factory': {
      img: 'assets/img/services-11.jpg',
      alt: 'Smart factory illustration',
      title: 'Smart Factory',
      desc: 'Industry 4.0 solutions for manufacturing: predictive maintenance, robotics integration, and real-time analytics.'
    }
  };

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      // swap active class
      navItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      // fetch key and data
      const key = item.getAttribute('data-key');
      const data = servicesData[key];

      // update detail panel
      detailImage.src = data.img;
      detailImage.alt = data.alt;
      detailTitle.textContent = data.title;
      detailDesc.textContent = data.desc;
    });
  });
});



// Initialize Owl Carousel for About section

//   $(document).ready(function () {
//     const carousel = $('.about-carousel');

//     carousel.owlCarousel({
//       loop: true,
//       margin: 30,
//       autoplay: true,
//       autoplayTimeout: 2500,
//       autoplayHoverPause: true,
//       nav: true,
//       navText: ['‹','›'],
//       dots: true,
//       responsive: {
//         0:    { items: 1 },
//         480:  { items: 2 },
//         768:  { items: 3 },
//         1024: { items: 4 },
//         1200: { items: 5 }
//       }
//     });

//     // Slide click handler
//     carousel.on('click', '.about-item', function () {
//       const url = $(this).data('link');
//       if (url) window.open(url, '_blank');
//     });
//   });
// </script>

