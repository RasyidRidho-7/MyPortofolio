// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Code background effect
const codeBg = document.getElementById('codeBg');
const codeSnippets = [
    "function calculateBMI(weight, height) {",
    "  return weight / (height * height);",
    "}",
    "const bmi = calculateBMI(70, 1.75);",
    "console.log('BMI:', bmi);",
    "",
    "<?php",
    "$conn = mysqli_connect('localhost', 'root', '', 'ecommerce');",
    "$query = 'SELECT * FROM products';",
    "$result = mysqli_query($conn, $query);",
    "?>",
    "",
    "@Test",
    "public void testLoginFunctionality() {",
    "  driver.findElement(By.id('username')).sendKeys('testuser');",
    "  driver.findElement(By.id('password')).sendKeys('password123');",
    "  driver.findElement(By.id('login-btn')).click();",
    "}",
    "",
    "class MainActivity : AppCompatActivity() {",
    "  override fun onCreate(savedInstanceState: Bundle?) {",
    "    super.onCreate(savedInstanceState)",
    "    setContentView(R.layout.activity_main)",
    "  }",
    "}",
    "",
    "SELECT * FROM users WHERE email = 'user@example.com';",
    "INSERT INTO products (name, price) VALUES ('Product', 99.99);",
    "UPDATE users SET password = 'newpass' WHERE id = 1;",
    "DELETE FROM cart WHERE user_id = 5;"
];

// Create floating code lines
for (let i = 0; i < 20; i++) {
    const codeLine = document.createElement('div');
    codeLine.className = 'code-line';
    codeLine.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
    codeLine.style.left = `${Math.random() * 100}%`;
    codeLine.style.animationDelay = `${Math.random() * 20}s`;
    codeLine.style.fontSize = `${12 + Math.random() * 6}px`;
    codeLine.style.opacity = `${0.3 + Math.random() * 0.5}`;
    codeBg.appendChild(codeLine);
}

// Animate project cards on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Set initial state for project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    projectObserver.observe(card);
});

// Set initial state for skill cards
document.querySelectorAll('.skill-category').forEach(skill => {
    skill.style.opacity = '0';
    skill.style.transform = 'translateY(20px)';
    skill.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    projectObserver.observe(skill);
});

// Check if profile image exists and show it
const profileImg = document.getElementById('profileImg');
const profilePlaceholder = document.getElementById('profilePlaceholder');

// Simulate checking if image exists
// In real scenario, you would use fetch or Image onload/onerror
// For now, we'll assume the image exists
setTimeout(() => {
    // If image loaded successfully, show it
    profileImg.style.display = 'block';
    profilePlaceholder.style.display = 'none';
}, 100);

// Update personal information
function updatePersonalInfo() {
    // Update email di contact section
    const emailElements = document.querySelectorAll('a[href^="mailto"]');
    emailElements.forEach(element => {
        element.href = 'mailto:muhammadrasyidridho33work@gmail.com';
        element.textContent = 'muhammadrasyidridho33work@gmail.com';
    });
    
    // Update telepon di contact section
    const phoneElements = document.querySelectorAll('a[href^="tel"]');
    phoneElements.forEach(element => {
        element.href = 'tel:+6281234567890';
        element.textContent = '+62 851 5622 9809';
    });
    
    // Update email di footer
    const footerEmail = document.querySelector('.footer-contact-item:nth-child(1) span');
    if (footerEmail) {
        footerEmail.textContent = 'muhammadrasyidridho33work@gmail.com';
    }
    
    // Update telepon di footer
    const footerPhone = document.querySelector('.footer-contact-item:nth-child(2) span');
    if (footerPhone) {
        footerPhone.textContent = '+62 851 5622 9809';
    }
    
    // Update GitHub link
    const githubLink = document.querySelector('.social-link');
    githubLink.href = 'https://github.com/usernamekamu';
    
    // Update copyright dengan nama
    const copyright = document.querySelector('.copyright');
    copyright.textContent = '© 2025 Muhammad Rasyid Ridho | Dibuat dengan HTML, CSS & JavaScript';
    
    // Update name di hero section
    const heroName = document.querySelector('.hero-highlight');
    heroName.textContent = 'Muhammad Rasyid Ridho';
    
    // Update project links dengan actual GitHub URLs
    const projectLinks = document.querySelectorAll('.project-link');
    const githubUrls = [
        'https://github.com/usernamekamu/e-commerce-project',
        'https://github.com/usernamekamu/bmi-calculator',
        'https://github.com/usernamekamu/siremaba-mobile',
        'https://github.com/usernamekamu/automation-testing'
    ];
    
    projectLinks.forEach((link, index) => {
        if (githubUrls[index]) {
            link.href = githubUrls[index];
        }
    });
}

// Call the function to update personal info
updatePersonalInfo();

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});