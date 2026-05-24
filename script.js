document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. FAQ Accordion Logic
    // ----------------------------------------------------
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const isExpanded = question.getAttribute('aria-expanded') === 'true';
            
            // Close other open accordion items (Optional, Netflix does this on some pages)
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem && item.classList.contains('open')) {
                    item.classList.remove('open');
                    const otherAnswer = item.querySelector('.faq-answer');
                    otherAnswer.style.maxHeight = '0px';
                    item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                }
            });
            
            // Toggle current item
            if (isExpanded) {
                faqItem.classList.remove('open');
                answer.style.maxHeight = '0px';
                question.setAttribute('aria-expanded', 'false');
            } else {
                faqItem.classList.add('open');
                // Calculate content height for smooth transition
                answer.style.maxHeight = answer.scrollHeight + 'px';
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Recalculate heights on window resize if any is open
    window.addEventListener('resize', () => {
        document.querySelectorAll('.faq-item.open').forEach(item => {
            const answer = item.querySelector('.faq-answer');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        });
    });


    // ----------------------------------------------------
    // 2. Email Form Validation
    // ----------------------------------------------------
    const forms = [
        {
            form: document.getElementById('hero-email-form'),
            input: document.getElementById('hero-email'),
            feedback: document.getElementById('hero-email-feedback')
        },
        {
            form: document.getElementById('faq-email-form'),
            input: document.getElementById('faq-email'),
            feedback: document.getElementById('faq-email-feedback')
        }
    ];

    const validateEmail = (email) => {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(String(email).toLowerCase());
    };

    forms.forEach(({ form, input, feedback }) => {
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailVal = input.value.trim();
            const currentLang = document.getElementById('langSelect').value;

            if (!emailVal) {
                feedback.textContent = currentLang === 'hi' 
                    ? 'ईमेल पता आवश्यक है।' 
                    : 'Email is required.';
                feedback.className = 'form-feedback error-msg';
            } else if (!validateEmail(emailVal)) {
                feedback.textContent = currentLang === 'hi' 
                    ? 'कृपया एक वैध ईमेल पता दर्ज करें।' 
                    : 'Please enter a valid email address.';
                feedback.className = 'form-feedback error-msg';
            } else {
                feedback.textContent = currentLang === 'hi'
                    ? 'धन्यवाद! आपकी सदस्यता प्रक्रिया शुरू हो रही है...'
                    : 'Thank you! Starting your membership process...';
                feedback.className = 'form-feedback success-msg';
                
                // Clear input after a short delay
                setTimeout(() => {
                    input.value = '';
                    feedback.textContent = '';
                }, 3000);
            }
        });

        // Clear error text on input edit
        input.addEventListener('input', () => {
            feedback.textContent = '';
        });
    });


    // ----------------------------------------------------
    // 3. Language Selector Logic (English / Hindi Translation)
    // ----------------------------------------------------
    const langSelectHeader = document.getElementById('langSelect');
    const langSelectFooter = document.getElementById('footerLangSelect');

    const dictionary = {
        en: {
            signin: "Sign In",
            heroTitle: "Unlimited movies, TV shows, and more",
            heroSubtitle: "Watch anywhere. Cancel anytime.",
            heroText: "Ready to watch? Enter your email to create or restart your membership.",
            emailLabel: "Email address",
            getStarted: "Get Started",
            tvTitle: "Enjoy on your TV",
            tvSubtitle: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
            downloadTitle: "Download your shows to watch offline",
            downloadSubtitle: "Save your favorites easily and always have something to watch.",
            downloadingText: "Downloading...",
            watchTitle: "Watch everywhere",
            watchSubtitle: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
            kidsTitle: "Create profiles for kids",
            kidsSubtitle: "Send kids on adventures with their favorite characters in a space made just for them—free with your membership.",
            faqTitle: "Frequently Asked Questions",
            faqQ1: "What is Netflix?",
            faqQ2: "How much does Netflix cost?",
            faqQ3: "Where can I watch?",
            faqQ4: "How do I cancel?",
            faqQ5: "What can I watch on Netflix?",
            faqQ6: "Is Netflix good for kids?",
            footerCall: "Questions? Call 000-800-919-1694",
            footerCountry: "Netflix India"
        },
        hi: {
            signin: "साइन इन करें",
            heroTitle: "अनलिमिटेड फ़िल्में, टीवी शो और बहुत कुछ",
            heroSubtitle: "जहां चाहें देखें. जब चाहें रद्द करें.",
            heroText: "देखने के लिए तैयार हैं? अपनी सदस्यता बनाने या रीस्टार्ट करने के लिए अपना ईमेल दर्ज करें.",
            emailLabel: "ईमेल पता",
            getStarted: "शुरू करें",
            tvTitle: "अपने टीवी पर आनंद लें",
            tvSubtitle: "स्मार्ट टीवी, प्लेस्टेशन, एक्सबॉक्स, क्रोमकास्ट, एप्पल टीवी, ब्लू-रे प्लेयर और बहुत कुछ पर देखें।",
            downloadTitle: "ऑफ़लाइन देखने के लिए अपने शो डाउनलोड करें",
            downloadSubtitle: "अपने पसंदीदा को आसानी से सहेजें और हमेशा देखने के लिए कुछ न कुछ रखें।",
            downloadingText: "डाउनलोड हो रहा है...",
            watchTitle: "हर जगह देखें",
            watchSubtitle: "अपने फोन, टैबलेट, लैपटॉप और टीवी पर असीमित फिल्में और टीवी शो स्ट्रीम करें।",
            kidsTitle: "बच्चों के लिए प्रोफाइल बनाएं",
            kidsSubtitle: "बच्चों को उनके पसंदीदा पात्रों के साथ एक ऐसी जगह पर रोमांच पर भेजें जो केवल उनके लिए बनी है—आपकी सदस्यता के साथ मुफ़्त।",
            faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
            faqQ1: "नेटफ्लिक्स क्या है?",
            faqQ2: "नेटफ्लिक्स की कीमत कितनी है?",
            faqQ3: "मैं कहां देख सकता हूं?",
            faqQ4: "मैं कैसे रद्द करूं?",
            faqQ5: "मैं नेटफ्लिक्स पर क्या देख सकता हूं?",
            faqQ6: "क्या नेटफ्लिक्स बच्चों के लिए अच्छा है?",
            footerCall: "प्रश्न हैं? 000-800-919-1694 पर कॉल करें",
            footerCountry: "नेटफ्लिक्स भारत"
        }
    };

    const translatePage = (lang) => {
        const t = dictionary[lang];
        
        // Navigation & Buttons
        document.querySelector('.btn-signin').textContent = t.signin;
        
        // Hero Section
        document.querySelector('.hero-title').textContent = t.heroTitle;
        document.querySelector('.hero-subtitle').textContent = t.heroSubtitle;
        document.querySelector('.hero-text').textContent = t.heroText;
        
        // Form inputs labels
        document.querySelectorAll('.email-label').forEach(label => {
            label.textContent = t.emailLabel;
        });
        
        // Get Started Buttons (preserving SVGs)
        document.querySelectorAll('.btn-get-started').forEach(btn => {
            btn.childNodes[0].nodeValue = t.getStarted + ' ';
        });
        
        // Features
        const storyCards = document.querySelectorAll('.story-card');
        
        // Enjoy on your TV (Card 1)
        storyCards[0].querySelector('.story-card-title').textContent = t.tvTitle;
        storyCards[0].querySelector('.story-card-subtitle').textContent = t.tvSubtitle;
        
        // Download Offline (Card 2)
        storyCards[1].querySelector('.story-card-title').textContent = t.downloadTitle;
        storyCards[1].querySelector('.story-card-subtitle').textContent = t.downloadSubtitle;
        storyCards[1].querySelector('.download-status').textContent = t.downloadingText;
        
        // Watch Everywhere (Card 3)
        storyCards[2].querySelector('.story-card-title').textContent = t.watchTitle;
        storyCards[2].querySelector('.story-card-subtitle').textContent = t.watchSubtitle;
        
        // Kids Profiles (Card 4)
        storyCards[3].querySelector('.story-card-title').textContent = t.kidsTitle;
        storyCards[3].querySelector('.story-card-subtitle').textContent = t.kidsSubtitle;
        
        // FAQ
        document.querySelector('.faq-title').textContent = t.faqTitle;
        document.querySelector('.faq-signup-text').textContent = t.heroText;
        
        const questions = document.querySelectorAll('.faq-question span');
        questions[0].textContent = t.faqQ1;
        questions[1].textContent = t.faqQ2;
        questions[2].textContent = t.faqQ3;
        questions[3].textContent = t.faqQ4;
        questions[4].textContent = t.faqQ5;
        questions[5].textContent = t.faqQ6;
        
        // Footer
        document.querySelector('.footer-contact a').textContent = t.footerCall;
        document.querySelector('.footer-country').textContent = t.footerCountry;

        // Reset FAQ answer heights if any were open during translation (since text sizes change)
        document.querySelectorAll('.faq-item.open').forEach(item => {
            const answer = item.querySelector('.faq-answer');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        });
    };

    // Event listeners to sync dropdowns and translate page
    langSelectHeader.addEventListener('change', (e) => {
        const selectedLang = e.target.value;
        langSelectFooter.value = selectedLang;
        translatePage(selectedLang);
    });

    langSelectFooter.addEventListener('change', (e) => {
        const selectedLang = e.target.value;
        langSelectHeader.value = selectedLang;
        translatePage(selectedLang);
    });
});
