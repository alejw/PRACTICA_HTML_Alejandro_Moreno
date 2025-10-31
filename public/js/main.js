$(document).ready(function() {
    // Manejo de los modales de video
    $('.modal').on('show.bs.modal', function () {
        var iframe = $(this).find('iframe');
        var src = iframe.attr('data-src');
        iframe.attr('src', src);
    });

    // Limpiar el src del iframe cuando se cierra el modal
    $('.modal').on('hide.bs.modal', function () {
        var iframe = $(this).find('iframe');
        iframe.attr('src', 'about:blank');
    });

    // Animación suave para el scroll
    $('a.nav-link').on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top
            }, 800);
        }
    });

    // Activar tooltips de Bootstrap
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    });

    // Añadir clase active al menú según la página actual
    var currentLocation = window.location.pathname;
    $('.nav-link').each(function() {
        var link = $(this).attr('href');
        if (currentLocation.includes(link)) {
            $(this).addClass('active');
            $(this).siblings().removeClass('active');
        }
    });
});