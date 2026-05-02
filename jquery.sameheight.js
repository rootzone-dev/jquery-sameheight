/*
 * Jquery Sameheight Responsive
 * https://github.com/DiederikLascaris/jquery-sameheight
 *
 * Author: D. Lascaris (Runesa)
 * Version: 2.0
 *
 * Licensed under the MIT license.
 *
 */

;(function($) {

    'use strict';

    var registry   = [];
    var resizeTimer = null;

    $.fn.sameheight = function() {
        var $this = $(this);

        registry.push($this);

        return applyHeight($this);
    };

    function applyHeight($elements) {
        var maxHeight = 0;

        $elements.each(function() {
            $(this).css('height', 'auto');
            var h = $(this).outerHeight();
            if (h > maxHeight) {
                maxHeight = h;
            }
        });

        return $elements.height(maxHeight);
    }

    // Debounced resize: herbereken hoogtes voor alle geregistreerde groepen.
    $(window).on('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            $.each(registry, function(i, $elements) {
                applyHeight($elements);
            });
        }, 100);
    });

})(jQuery);
