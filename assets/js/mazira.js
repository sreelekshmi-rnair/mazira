/* Mazira site fixes (loaded after the template's script.js) */
(function ($) {
    "use strict";

    $(function () {

        // 1. Faster loading screen: hide it as soon as the page structure is ready,
        //    instead of waiting for every image on the page + an extra 1.5 seconds.
        $('.loader-wrap').stop(true, true).fadeOut(300);

        // 2. Mobile menu: close the menu, then scroll to the tapped section.
        //    (The template left the menu open on top of the page, so taps seemed to do nothing.)
        var $mobileLinks = $('.mobile-menu .menu-outer a[href^="#"]');

        $mobileLinks.off('click.onePageNav').on('click', function (e) {
            var target = $(this).attr('href');
            var $section = $(target);
            if (!$section.length) { return; }

            e.preventDefault();
            e.stopPropagation();

            $('body').removeClass('mobile-menu-visible');
            $mobileLinks.parent().removeClass('current');
            $(this).parent().addClass('current');

            var headerSpace = 70; // room for the sticky header
            setTimeout(function () {
                $('html, body').stop().animate({
                    scrollTop: Math.max($section.offset().top - headerSpace, 0)
                }, 700);
            }, 250); // let the menu start closing first
        });
    });

})(window.jQuery);

/* Photo viewer for the "Our Facility" gallery (no plugin needed) */
(function () {
    "use strict";
    var all = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
    if (!all.length) { return; }
    var links = all;

    // category filter (Gallery page)
    var buttons = Array.prototype.slice.call(document.querySelectorAll('.gallery-filter button'));
    buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var f = btn.getAttribute('data-filter');
            buttons.forEach(function (b) { b.classList.toggle('active', b === btn); });
            document.querySelectorAll('.gallery-col[data-cat]').forEach(function (col) {
                col.style.display = (f === 'all' || col.getAttribute('data-cat') === f) ? '' : 'none';
            });
        });
    });
    function visible() {
        return all.filter(function (a) { return a.offsetParent !== null; });
    }

    var box = document.createElement('div');
    box.className = 'mz-lightbox';
    box.innerHTML = '<button class="mz-close" aria-label="Close">&times;</button>' +
        '<button class="mz-prev" aria-label="Previous">&#8249;</button>' +
        '<img alt=""><div class="mz-caption"></div>' +
        '<button class="mz-next" aria-label="Next">&#8250;</button>';
    document.body.appendChild(box);
    var img = box.querySelector('img'), cap = box.querySelector('.mz-caption'), index = 0;

    function show(i) {
        index = (i + links.length) % links.length;
        img.src = links[index].getAttribute('href');
        img.alt = links[index].querySelector('img').alt;
        cap.textContent = links[index].getAttribute('data-caption') || '';
        box.classList.add('open');
    }
    function close() { box.classList.remove('open'); }

    all.forEach(function (a) {
        a.addEventListener('click', function (e) {
            e.preventDefault();
            links = visible();           // only step through photos currently shown
            show(links.indexOf(a));
        });
    });
    box.querySelector('.mz-close').addEventListener('click', close);
    box.querySelector('.mz-prev').addEventListener('click', function () { show(index - 1); });
    box.querySelector('.mz-next').addEventListener('click', function () { show(index + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) { close(); } });
    document.addEventListener('keydown', function (e) {
        if (!box.classList.contains('open')) { return; }
        if (e.key === 'Escape') { close(); }
        if (e.key === 'ArrowLeft') { show(index - 1); }
        if (e.key === 'ArrowRight') { show(index + 1); }
    });
})();
