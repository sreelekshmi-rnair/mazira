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
