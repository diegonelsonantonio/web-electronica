// Funcionalidad para cambio de pestañas y mejoras responsive
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    initializeImageGallery();
    initializeResponsiveFeatures();
});

function initializeTabs() {
    const productTab = document.getElementById('product-tab');
    const imagesTab = document.getElementById('images-tab');
    const informationSection = document.getElementById('information-section');
    const imagesSection = document.getElementById('images-section');

    if (!productTab || !imagesTab || !informationSection || !imagesSection) {
        return;
    }

    productTab.addEventListener('click', function() {
        // Mostrar sección de producto
        informationSection.classList.remove('hidden');
        imagesSection.classList.add('hidden');
        
        // Actualizar estilos de pestañas
        productTab.classList.remove('bg-gray-100', 'text-gray-700');
        productTab.classList.add('bg-blue-600', 'text-white');
        imagesTab.classList.remove('bg-blue-600', 'text-white');
        imagesTab.classList.add('bg-gray-100', 'text-gray-700');
    });

    imagesTab.addEventListener('click', function() {
        // Mostrar sección de imágenes
        informationSection.classList.add('hidden');
        imagesSection.classList.remove('hidden');
        
        // Actualizar estilos de pestañas
        imagesTab.classList.remove('bg-gray-100', 'text-gray-700');
        imagesTab.classList.add('bg-blue-600', 'text-white');
        productTab.classList.remove('bg-blue-600', 'text-white');
        productTab.classList.add('bg-gray-100', 'text-gray-700');
    });
}

function initializeImageGallery() {
    // Función para cambiar imagen principal
    window.toExchangeImage = function(thumbnail) {
        const mainImage = document.getElementById('img_main');
        if (mainImage && thumbnail) {
            mainImage.src = thumbnail.src;
            
            // Agregar efecto de transición
            mainImage.style.opacity = '0.5';
            setTimeout(() => {
                mainImage.style.opacity = '1';
            }, 150);
        }
    };

    // Función para ver imagen en modal (implementación básica)
    window.viewImage = function(imageSrc) {
        // Crear modal simple para ver imagen
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4';
        modal.innerHTML = `
            <div class="relative max-w-4xl max-h-full">
                <img src="${imageSrc}" alt="Imagen ampliada" class="max-w-full max-h-full object-contain">
                <button class="absolute top-4 right-4 text-white text-2xl hover:text-gray-300" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        // Cerrar modal al hacer clic fuera de la imagen
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        document.body.appendChild(modal);
    };
}

function initializeResponsiveFeatures() {
    // Mejorar navegación horizontal en móviles
    const navContainer = document.querySelector('.nav-container');
    if (navContainer) {
        // Agregar indicadores de scroll
        updateScrollIndicators(navContainer);
        navContainer.addEventListener('scroll', () => updateScrollIndicators(navContainer));
    }

    // Mejorar sidebar responsive
    const sidebar = document.querySelector('aside');
    if (sidebar) {
        // En móviles, convertir sidebar en dropdown
        if (window.innerWidth < 1024) {
            createMobileSidebar(sidebar);
        }
    }

    // Optimizar imágenes para diferentes tamaños de pantalla
    optimizeImages();
    
    // Agregar listener para cambios de orientación
    window.addEventListener('orientationchange', function() {
        setTimeout(optimizeImages, 100);
    });
}

function updateScrollIndicators(container) {
    const scrollLeft = container.scrollLeft;
    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;
    
    // Agregar clases para indicar si se puede hacer scroll
    if (scrollLeft > 0) {
        container.classList.add('can-scroll-left');
    } else {
        container.classList.remove('can-scroll-left');
    }
    
    if (scrollLeft < scrollWidth - clientWidth - 1) {
        container.classList.add('can-scroll-right');
    } else {
        container.classList.remove('can-scroll-right');
    }
}

function createMobileSidebar(sidebar) {
    // Esta función convertiría el sidebar en un dropdown para móviles
    // Por ahora, solo agregamos clases para mejor responsive
    sidebar.classList.add('mobile-optimized');
}

function optimizeImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // Agregar loading lazy para mejor performance
        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }
        
        // Agregar clases responsive
        if (!img.classList.contains('responsive-img')) {
            img.classList.add('responsive-img', 'transition-smooth');
        }
    });
}

// Función para mejorar la experiencia táctil en móviles
function addTouchSupport() {
    const thumbnails = document.querySelectorAll('.thumbnail-container img');
    thumbnails.forEach(thumb => {
        thumb.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        thumb.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Inicializar soporte táctil
document.addEventListener('DOMContentLoaded', addTouchSupport);

// Función para manejar el redimensionamiento de ventana
window.addEventListener('resize', function() {
    // Recalcular layouts responsive
    const sidebar = document.querySelector('aside');
    if (sidebar) {
        if (window.innerWidth < 1024) {
            sidebar.classList.add('mobile-hidden');
        } else {
            sidebar.classList.remove('mobile-hidden');
        }
    }
});