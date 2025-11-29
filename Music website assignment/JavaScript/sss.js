/** Super Simple Slider by @intllgnt **/
;(function($, window, document, undefined) {
    $.fn.sss = function(options) {
        var settings = $.extend({
            slideShow : true,
            startOn : 0,
            speed : 3500,
            transition : 400,
            arrows : true // Enable arrows
        }, options);

        return this.each(function() {
            var wrapper = $(this),
                slides = wrapper.children().wrapAll('<div class="sss"/>').addClass('ssslide'),
                slider = wrapper.find('.sss'),
                slide_count = slides.length,
                transition = settings.transition,
                starting_slide = settings.startOn,
                target = starting_slide > slide_count - 1 ? 0 : starting_slide,
                animating = false,
                clicked,
                timer,
                key,
                prev,
                next;

            var reset_timer = settings.slideShow ? function() {
                clearTimeout(timer);
                timer = setTimeout(next_slide, settings.speed);
            } : $.noop;

            function get_height(target) {
                return ((slides.eq(target).height() / slider.width()) * 100) + '%';
            }

            function animate_slide(target) {
                if (!animating) {
                    animating = true;
                    var target_slide = slides.eq(target);
                    target_slide.fadeIn(transition);
                    slides.not(target_slide).fadeOut(transition);

                    slider.animate({paddingBottom: get_height(target)}, transition, function() {
                        animating = false;
                    });

                    reset_timer();

                    
                }
            }
        });
    };
})(jQuery, window, document);
