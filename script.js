// Login Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Basic validation
            if (username && password) {
                alert(`ยินดีต้อนรับ, ${username}!\n\nนี่คือตัวอย่างฟอร์มเข้าสู่ระบบ\nในการใช้งานจริง จะต้องเชื่อมต่อกับระบบ backend`);
                
                // Clear form
                loginForm.reset();
            } else {
                alert('กรุณากรอกชื่อผู้ใช้และรหัสผ่าน');
            }
        });
    }
    
    // Add smooth scroll behavior for the page
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
