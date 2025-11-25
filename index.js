/* --- index.js: Simple Portfolio Functionality with i18n & RTL --- */

// --- 1. LANGUAGE DATA STORE ---
const translations = {
    'en': {
        'page-title': 'Abdusalim - Simple Portfolio',
        'nav-home': 'Home',
        'nav-about': 'About Me',
        'nav-skills': 'Skills',
        'nav-projects': 'Projects',
        'nav-contact': 'Contact',
        'btn-get-in-touch': 'Get In Touch',
        'home-headline': 'Hello, I\'m Abdusalim.',
        'home-subtitle': 'A Passionate Web Developer & Designer.',
        'btn-view-work': 'View My Work',
        'h2-about': 'About Me 🙋‍♂️',
        'p-about-1': 'I am a **Full-Stack Developer** based in Kigali, Rwanda, with a focus on creating modern, scalable, and user-friendly web applications. My expertise lies in translating complex requirements into elegant code solutions, primarily using the MERN stack (MongoDB, Express, React, Node.js).',
        'p-about-2': 'I thrive in collaborative environments and am committed to continuous learning, always adopting the latest industry best practices. My goal is to build digital experiences that are not only functional but truly delightful for the end-user. Let\'s build something amazing together!',
        'h2-skills': 'Technical Skills 💻',
        'skill-frontend-title': 'Frontend Development',
        'skill-frontend-list-4': 'Responsive Design & UI/UX',
        'skill-backend-title': 'Backend Development',
        'skill-backend-list-1': 'Node.js & Express.js',
        'skill-backend-list-2': 'Python (Django/Flask)',
        'skill-backend-list-3': 'RESTful APIs & GraphQL',
        'skill-backend-list-4': 'Authentication (OAuth, JWT)',
        'skill-tools-title': 'Databases & Tools',
        'skill-tools-list-3': 'AWS / Google Cloud',
        'skill-tools-list-4': 'Docker & Kubernetes',
        'h2-projects': 'My Recent Projects 💡',
        'p-projects-intro': 'A selection of projects demonstrating my commitment to full-stack development and quality user experience.',
        'project-1-title': 'E-Commerce Platform',
        'project-1-desc': 'A full-featured shopping cart built with React and Node/Express.',
        'project-2-title': 'Real-Time Chat App',
        'project-2-desc': 'Uses WebSockets for instant messaging between users.',
        'project-3-title': 'Data Visualization Dashboard',
        'project-3-desc': 'A custom dashboard using D3.js to display key metrics.',
        'btn-view-demo': 'View Demo',
        'btn-view-code': 'View Code',
        'btn-view-demo-2': 'View Demo',
        'h2-contact': 'Contact Me 👋',
        'p-contact-intro': 'I am currently open to new opportunities and collaborations. Send me a message, and I will get back to you as soon as possible.',
        'input-name-placeholder': 'Full Name',
        'input-email-placeholder': 'Email Address',
        'input-message-placeholder': 'Your Message',
        'btn-send-message': 'Send Message',
        'h3-contact-details': 'My Details',
        'phone-label': '📞 Phone:',
        'email-label': '📧 Email:',
        'location-label': '📍 Location:',
        'footer-copyright': '© 2025 Abdusalim - Simple Portfolio. All rights reserved.',
    },
    'es': {
        'page-title': 'Abdusalim - Portafolio Simple',
        'nav-home': 'Inicio',
        'nav-about': 'Sobre Mí',
        'nav-skills': 'Habilidades',
        'nav-projects': 'Proyectos',
        'nav-contact': 'Contacto',
        'btn-get-in-touch': 'Contáctame',
        'home-headline': 'Hola, soy Abdusalim.',
        'home-subtitle': 'Desarrollador y Diseñador Web Apasionado.',
        'btn-view-work': 'Ver Mi Trabajo',
        'h2-about': 'Sobre Mí 🙋‍♂️',
        'p-about-1': 'Soy un **Desarrollador Full-Stack** con sede en Kigali, Ruanda, enfocado en crear aplicaciones web modernas, escalables y fáciles de usar. Mi experiencia radica en traducir requisitos complejos en soluciones de código elegantes, principalmente utilizando el stack MERN (MongoDB, Express, React, Node.js).',
        'p-about-2': 'Prospero en entornos colaborativos y estoy comprometido con el aprendizaje continuo, adoptando siempre las últimas mejores prácticas de la industria. Mi objetivo es construir experiencias digitales que no solo sean funcionales sino verdaderamente agradables para el usuario final. ¡Construyamos algo increíble juntos!',
        'h2-skills': 'Habilidades Técnicas 💻',
        'skill-frontend-title': 'Desarrollo Frontend',
        'skill-frontend-list-4': 'Diseño Adaptable y UI/UX',
        'skill-backend-title': 'Desarrollo Backend',
        'skill-backend-list-1': 'Node.js y Express.js',
        'skill-backend-list-2': 'Python (Django/Flask)',
        'skill-backend-list-3': 'APIs RESTful y GraphQL',
        'skill-backend-list-4': 'Autenticación (OAuth, JWT)',
        'skill-tools-title': 'Bases de Datos y Herramientas',
        'skill-tools-list-3': 'AWS / Google Cloud',
        'skill-tools-list-4': 'Docker y Kubernetes',
        'h2-projects': 'Mis Proyectos Recientes 💡',
        'p-projects-intro': 'Una selección de proyectos que demuestran mi compromiso con el desarrollo full-stack y la experiencia de usuario de calidad.',
        'project-1-title': 'Plataforma de Comercio Electrónico',
        'project-1-desc': 'Un carrito de compras completo construido con React y Node/Express.',
        'project-2-title': 'Aplicación de Chat en Tiempo Real',
        'project-2-desc': 'Utiliza WebSockets para mensajería instantánea entre usuarios.',
        'project-3-title': 'Panel de Visualización de Datos',
        'project-3-desc': 'Un panel personalizado que utiliza D3.js para mostrar métricas clave.',
        'btn-view-demo': 'Ver Demostración',
        'btn-view-code': 'Ver Código',
        'btn-view-demo-2': 'Ver Demostración',
        'h2-contact': 'Contáctame 👋',
        'p-contact-intro': 'Actualmente estoy abierto a nuevas oportunidades y colaboraciones. Envíame un mensaje y me pondré en contacto contigo lo antes posible.',
        'input-name-placeholder': 'Nombre Completo',
        'input-email-placeholder': 'Dirección de Correo',
        'input-message-placeholder': 'Tu Mensaje',
        'btn-send-message': 'Enviar Mensaje',
        'h3-contact-details': 'Mis Detalles',
        'phone-label': '📞 Teléfono:',
        'email-label': '📧 Correo:',
        'location-label': '📍 Ubicación:',
        'footer-copyright': '© 2025 Abdusalim - Portafolio Simple. Todos los derechos reservados.',
    },
    'ar': {
        'page-title': 'عبد السلام - محفظة بسيطة',
        'nav-home': 'الرئيسية',
        'nav-about': 'عني',
        'nav-skills': 'المهارات',
        'nav-projects': 'المشاريع',
        'nav-contact': 'اتصل بي',
        'btn-get-in-touch': 'تواصل معي',
        'home-headline': 'أهلاً، أنا عبد السلام.',
        'home-subtitle': 'مطور ومصمم مواقع متحمس.',
        'btn-view-work': 'شاهد أعمالي',
        'h2-about': 'عني 🙋‍♂️',
        'p-about-1': 'أنا **مطور ويب متكامل** (Full-Stack) مقيم في كيغالي، رواندا، وأركز على بناء تطبيقات ويب حديثة وقابلة للتطوير وسهلة الاستخدام. تكمن خبرتي في ترجمة المتطلبات المعقدة إلى حلول برمجية أنيقة، باستخدام حزمة MERN بشكل أساسي (MongoDB, Express, React, Node.js).',
        'p-about-2': 'أزدهر في بيئات العمل التعاونية وألتزم بالتعلم المستمر، وأعتمد دائمًا أحدث الممارسات في الصناعة. هدفي هو بناء تجارب رقمية ليست وظيفية فحسب، بل ممتعة حقًا للمستخدم النهائي. لِنَبْنِ شيئًا مذهلاً معًا!',
        'h2-skills': 'المهارات التقنية 💻',
        'skill-frontend-title': 'تطوير الواجهة الأمامية',
        'skill-frontend-list-4': 'تصميم متجاوب وتجربة المستخدم',
        'skill-backend-title': 'تطوير الواجهة الخلفية',
        'skill-backend-list-1': 'Node.js و Express.js',
        'skill-backend-list-2': 'Python (Django/Flask)',
        'skill-backend-list-3': 'واجهات برمجة تطبيقات RESTful و GraphQL',
        'skill-backend-list-4': 'المصادقة (OAuth, JWT)',
        'skill-tools-title': 'قواعد البيانات والأدوات',
        'skill-tools-list-3': 'AWS / Google Cloud',
        'skill-tools-list-4': 'Docker و Kubernetes',
        'h2-projects': 'مشاريعي الحديثة 💡',
        'p-projects-intro': 'مجموعة مختارة من المشاريع التي تظهر التزامي بالتطوير المتكامل والجودة في تجربة المستخدم.',
        'project-1-title': 'منصة تجارة إلكترونية',
        'project-1-desc': 'عربة تسوق كاملة الميزات مبنية باستخدام React و Node/Express.',
        'project-2-title': 'تطبيق دردشة في الوقت الفعلي',
        'project-2-desc': 'يستخدم WebSockets للمراسلة الفورية بين المستخدمين.',
        'project-3-title': 'لوحة تحكم لتصور البيانات',
        'project-3-desc': 'لوحة تحكم مخصصة تستخدم D3.js لعرض المقاييس الرئيسية.',
        'btn-view-demo': 'مشاهدة العرض',
        'btn-view-code': 'مشاهدة الكود',
        'btn-view-demo-2': 'مشاهدة العرض',
        'h2-contact': 'اتصل بي 👋',
        'p-contact-intro': 'أنا حاليًا منفتح على فرص وتعاونات جديدة. أرسل لي رسالة، وسأعاود الاتصال بك في أقرب وقت ممكن.',
        'input-name-placeholder': 'الاسم الكامل',
        'input-email-placeholder': 'البريد الإلكتروني',
        'input-message-placeholder': 'رسالتك',
        'btn-send-message': 'إرسال الرسالة',
        'h3-contact-details': 'تفاصيلي',
        'phone-label': '📞 الهاتف:',
        'email-label': '📧 البريد الإلكتروني:',
        'location-label': '📍 الموقع:',
        'footer-copyright': '© 2025 عبد السلام - محفظة بسيطة. جميع الحقوق محفوظة.',
    },
};

// --- 2. LANGUAGE SWITCHER FUNCTION ---
window.changeLanguage = function(lang) {
    const currentTranslation = translations[lang];
    if (!currentTranslation) return;

    const body = document.body;
    // CRITICAL: Set the direction attribute for CSS RTL rules
    body.setAttribute('lang', lang);
    document.documentElement.setAttribute('lang', lang);
    
    // Update text content and attributes
    document.querySelectorAll('[data-i18n-key]').forEach(element => {
        const key = element.getAttribute('data-i18n-key');
        if (currentTranslation[key]) {
            const content = currentTranslation[key];
            
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                // Update placeholder for input/textarea
                element.setAttribute('placeholder', content);
            } else if (key === 'page-title') {
                // Update document title
                document.title = content;
            } else if (element.tagName === 'STRONG' || element.tagName === 'P') {
                // Handle text with possible strong/bold formatting (like in About Me)
                element.innerHTML = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            } else {
                // Update general text content
                element.textContent = content;
            }
        }
    });

    // Reset success/error message display
    const successMsg = document.getElementById('successMsg');
    successMsg.style.display = 'none';
    
    // Save preference (optional, but good practice)
    localStorage.setItem('portfolioLang', lang);
};

// --- 3. ON LOAD INITIALIZATION & CORE FUNCTIONALITY ---
document.addEventListener('DOMContentLoaded', () => {
    // Apply saved language or default to English
    const savedLang = localStorage.getItem('portfolioLang') || 'en';
    const langSelect = document.getElementById('language-select');
    if (langSelect.querySelector(`option[value="${savedLang}"]`)) {
        langSelect.value = savedLang;
    }
    changeLanguage(savedLang);

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.hostname === window.location.hostname) {
                e.preventDefault();
                const targetElement = document.querySelector(this.getAttribute('href'));
                
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }

                const navLinks = document.querySelector('.nav-links');
                if (navLinks.classList.contains('active')) {
                    toggleMenu(); 
                }
            }
        });
    });

    // --- Mobile Menu Toggle (Exposed globally) ---
    window.toggleMenu = function() {
        const navLinks = document.querySelector('.nav-links');
        const menuIcon = document.querySelector('.menu-icon');
        
        navLinks.classList.toggle('active');
        menuIcon.innerHTML = navLinks.classList.contains('active') ? '✖' : '☰';
    };

    // --- Contact Form Submission Handler (Exposed globally) ---
    window.handleSubmit = function(event) {
        event.preventDefault();
        const lang = localStorage.getItem('portfolioLang') || 'en';
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const successMsg = document.getElementById('successMsg');
        
        // Error and Success messages based on current language
        let errorMsg;
        let successTemplate;

        if (lang === 'ar') {
            errorMsg = '❌ الرجاء ملء جميع الحقول المطلوبة.';
            successTemplate = `✅ شكرًا لك، ${name}! تم إرسال رسالتك. سأعاود الاتصال بك قريبًا.`;
        } else if (lang === 'es') {
            errorMsg = '❌ Por favor, rellene todos los campos requeridos.';
            successTemplate = `✅ Gracias, ${name}! Tu mensaje ha sido enviado. Me pondré en contacto contigo en breve.`;
        } else { // 'en'
            errorMsg = '❌ Please fill out all required fields.';
            successTemplate = `✅ Thank you, ${name}! Your message has been sent. I will get back to you shortly.`;
        }


        if (!name || !email || !message) {
            successMsg.textContent = errorMsg;
            successMsg.style.color = '#dc3545';
            successMsg.style.display = 'block';
            return;
        }

        console.log('Contact Form Submitted:', { name, email, message });

        successMsg.textContent = successTemplate;
        successMsg.style.color = '#28a745';
        successMsg.style.display = 'block';
        document.getElementById('contactForm').reset();
    };
});