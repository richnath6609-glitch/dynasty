document.addEventListener('DOMContentLoaded', () => {
    const orderForm = document.getElementById('orderForm');

    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value.trim();
        const style = document.getElementById('style').value;
        const color = document.getElementById('color').value;
        const size = document.getElementById('size').value;
        const paymentRef = document.getElementById('paymentRef').value.trim();

        if (!name || !style || !color || !size || !paymentRef) {
            alert('Please fill out all fields completely before proceeding.');
            return;
        }

        // WhatsApp Details
        const phoneNumber = '233599261921';

        // Message Formatting
        const textMessage = `Hello, I'd like to order a PENSA UMaT T-shirt!
        
*Order Details:*
- *Name:* ${name}
- *Style:* ${style}
- *Color:* ${color}
- *Size:* ${size}
- *Payment Account/Ref:* ${paymentRef}

Powered by Challenge 26!`;

        // Encode the message
        const encodedMessage = encodeURIComponent(textMessage);

        // API URL
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

        // Redirect
        window.open(whatsappUrl, '_blank');
    });

    // Smooth Scrolling for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetElement = document.querySelector(this.getAttribute('href'));

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });

    // Collection Tabs Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Show target content
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });
});
