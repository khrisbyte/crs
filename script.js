        // 1. Animaciones al hacer scroll
        const reveals = document.querySelectorAll('.reveal');
        const revealOnScroll = () => {
            const windowHeight = window.innerHeight;
            reveals.forEach(el => {
                const elementTop = el.getBoundingClientRect().top;
                if (elementTop < windowHeight - 80) {
                    el.classList.add('active');
                }
            });
        };
        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll(); // Activar los visibles al cargar

        // 2. Lightbox de galería
        function openLightbox(src, caption) {
            document.getElementById('lightboxImg').src = src;
            document.getElementById('lightboxCaption').textContent = caption;
            const modal = document.getElementById('lightboxModal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }
        function closeLightbox() {
            const modal = document.getElementById('lightboxModal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        // 3. Envío dinámico a WhatsApp desde el formulario
        function enviarWhatsApp(e) {
            e.preventDefault();
            const telefono = "5218120316901"; 
            const servicio = document.getElementById('servicioSelect').value;
            const zona = document.getElementById('zonaInput').value;
            const medidas = document.getElementById('medidasInput').value || "Por definir en visita";
            
            const mensaje = `Hola CRS, me gustaría solicitar una cotización:\n• *Servicio:* ${servicio}\n• *Zona:* ${zona}\n• *Medidas aprox:* ${medidas}`;
            const url = `https://wa.me/5218120316901?text=${encodeURIComponent(mensaje)}`;
            window.open(url, '_blank');
        }