(function ($) {
    "use strict";

    var isMobile = function () {
        return window.innerWidth < 992;
    };

    /* ---------- Spinner ---------- */
    var spinner = function () {
        setTimeout(function () {
            var $spinner = $('#spinner');
            if ($spinner.length) {
                $spinner.addClass('hide');
            }
        }, 350);
    };
    spinner();

    /* ---------- WOW scroll reveal ---------- */
    if (typeof WOW !== 'undefined') {
        new WOW().init();
    }

    /* ---------- Sticky navbar with glass transition ---------- */
    var navScroll = function () {
        var $nav = $('.site-navbar');
        if (!$nav.length) return;
        var scrolled = $(window).scrollTop() > 60;
        $nav.toggleClass('scrolled', scrolled);
    };
    $(window).on('scroll', navScroll);
    navScroll();

    /* ---------- Dark / Light Mode Toggle ---------- */
    var initTheme = function () {
        var saved = localStorage.getItem('theme');
        if (saved) {
            document.documentElement.setAttribute('data-theme', saved);
        }
    };
    initTheme();

    $(document).on('click', '#themeToggle', function () {
        var current = document.documentElement.getAttribute('data-theme');
        var next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    });

    /* ---------- Language Selector ---------- */
    $(document).on('click', '.topbar-lang .dropdown-item', function (e) {
        e.preventDefault();
        var lang = $(this).data('lang');
        var label = $(this).text();
        $('.topbar-lang .dropdown-item').removeClass('active');
        $(this).addClass('active');
        $('.topbar-lang > a').html('<i class="bi bi-globe2"></i>' + label);
        localStorage.setItem('lang', lang);
    });

    var savedLang = localStorage.getItem('lang');
    if (savedLang) {
        $('.topbar-lang .dropdown-item').removeClass('active');
        $('.topbar-lang .dropdown-item[data-lang="' + savedLang + '"]').addClass('active');
        var langLabel = $('.topbar-lang .dropdown-item.active').text();
        if (langLabel) {
            $('.topbar-lang > a').html('<i class="bi bi-globe2"></i>' + langLabel);
        }
    }

    /* ---------- Back to top ---------- */
    var backToTop = function () {
        var $btn = $('.back-to-top');
        if ($(window).scrollTop() > 420) {
            $btn.addClass('show');
        } else {
            $btn.removeClass('show');
        }
    };
    $(window).on('scroll', backToTop);
    backToTop();

    $('.back-to-top').on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, 900, 'easeInOutExpo');
    });

    /* ---------- Dropdown on hover (desktop only) ---------- */
    var $dropdown = $('.site-navbar .dropdown');
    var showClass = 'show';

    $(window).on('load resize', function () {
        if (!isMobile()) {
            $dropdown.on('mouseenter', function () {
                var $this = $(this);
                $this.addClass(showClass);
                $this.children('.dropdown-toggle').attr('aria-expanded', 'true');
                $this.find('.dropdown-menu').addClass(showClass);
            }).on('mouseleave', function () {
                var $this = $(this);
                $this.removeClass(showClass);
                $this.children('.dropdown-toggle').attr('aria-expanded', 'false');
                $this.find('.dropdown-menu').removeClass(showClass);
            });
        } else {
            $dropdown.off('mouseenter mouseleave');
        }
    });

    /* ---------- Close mobile menu after clicking a link ---------- */
    $('.site-navbar .navbar-collapse .nav-link, .site-navbar .navbar-collapse .dropdown-item, .site-navbar .navbar-cta a')
        .on('click', function (e) {
            if ($(this).hasClass('dropdown-toggle')) return;
            if (isMobile() && $('.site-navbar .navbar-collapse').hasClass('show')) {
                $('.site-navbar .navbar-toggler').trigger('click');
            }
        });

    /* ---------- Counter up (stats) ---------- */
    if ($.fn.counterUp && $('[data-toggle="counter-up"]').length) {
        $('[data-toggle="counter-up"]').counterUp({
            delay: 10,
            time: 1800
        });
    }

    /* ---------- Testimonials carousel ---------- */
    if ($.fn.owlCarousel && $('.testimonial-carousel').length) {
        $('.testimonial-carousel').owlCarousel({
            autoplay: true,
            smartSpeed: 1200,
            dots: true,
            loop: true,
            nav: false,
            margin: 24,
            responsive: {
                0: { items: 1 },
                576: { items: 1 },
                768: { items: 2 },
                992: { items: 3 }
            }
        });
    }

    /* ---------- Vendor / partners carousel ---------- */
    if ($.fn.owlCarousel && $('.vendor-carousel').length) {
        $('.vendor-carousel').owlCarousel({
            loop: true,
            margin: 48,
            dots: false,
            nav: false,
            autoplay: true,
            smartSpeed: 900,
            autoplayHoverPause: true,
            responsive: {
                0: { items: 3 },
                576: { items: 4 },
                768: { items: 6 },
                992: { items: 8 }
            }
        });
    }

    /* ---------- Before / After slider ---------- */
    var initBaSlider = function ($slider) {
        var isDown = false;

        var update = function (clientX) {
            var rect = $slider[0].getBoundingClientRect();
            var pos = ((clientX - rect.left) / rect.width) * 100;
            pos = Math.max(4, Math.min(96, pos));
            $slider[0].style.setProperty('--pos', pos + '%');
        };

        $slider
            .on('pointerdown', function (e) {
                isDown = true;
                $slider.addClass('dragging');
                e.preventDefault();
                update(e.clientX);
            })
            .on('pointermove', function (e) {
                if (isDown) update(e.clientX);
            });

        $(window).on('pointerup pointercancel', function () {
            if (isDown) {
                isDown = false;
                $slider.removeClass('dragging');
            }
        });
    };

    $('.ba-slider').each(function () {
        initBaSlider($(this));
    });

    /* ---------- Booking wizard (quote.html) ---------- */
    var initWizard = function () {
        var $wizard = $('#bookingWizard');
        if (!$wizard.length) return;

        var $panels = $wizard.find('.step-panel');
        var $steps = $wizard.find('.step-indicator .step');
        var $progress = $wizard.find('.step-indicator');
        var current = 1;
        var total = $panels.length;

        var update = function () {
            $panels.removeClass('active').filter('[data-step="' + current + '"]').addClass('active');
            $steps.each(function () {
                var n = parseInt($(this).data('step'), 10);
                $(this).removeClass('active done');
                if (n < current) $(this).addClass('done');
                if (n === current) $(this).addClass('active');
            });
            $progress[0].style.setProperty('--progress', ((current - 1) / (total - 1) * 100) + '%');
        };

        $wizard.on('click', '.js-next', function (e) {
            e.preventDefault();
            if (current < total) {
                current++;
                update();
                $('html, body').animate({ scrollTop: $wizard.offset().top - 110 }, 500, 'easeInOutExpo');
            }
        });

        $wizard.on('click', '.js-prev', function (e) {
            e.preventDefault();
            if (current > 1) {
                current--;
                update();
            }
        });

        $wizard.on('click', '.js-confirm', function (e) {
            e.preventDefault();
            $panels.hide();
            $wizard.find('.wizard-success').fadeIn(400).css('display', 'block');
            $wizard.find('.step-indicator').find('.step').addClass('done');
            $progress[0].style.setProperty('--progress', '100%');
            $('html, body').animate({ scrollTop: $wizard.offset().top - 110 }, 500, 'easeInOutExpo');
        });

        // Service option picker
        $wizard.on('click', '.service-option', function () {
            $(this).closest('.row').find('.service-option').removeClass('selected');
            $(this).addClass('selected');
            $wizard.find('.rs-service').text($(this).find('h5').text());
        });

        // Date option picker
        $wizard.on('click', '.date-option', function () {
            $(this).closest('.row').find('.date-option').removeClass('selected');
            $(this).addClass('selected');
            var d = $(this).data('value') || $(this).text().trim();
            $wizard.find('.rs-date').text(d);
        });

        // Time option picker
        $wizard.on('click', '.time-option', function () {
            $(this).closest('.row').find('.time-option').removeClass('selected');
            $(this).addClass('selected');
            $wizard.find('.rs-time').text($(this).text().trim());
        });

        // Live name sync
        $wizard.on('input', '.js-name', function () {
            var v = $(this).val() || 'Your Name';
            $wizard.find('.rs-name').text(v);
        });

        // Live service sync from select
        $wizard.on('change', '.js-service-select', function () {
            $wizard.find('.rs-service').text($(this).find('option:selected').text());
        });

        update();
    };

    initWizard();

    /* ---------- FAQ accordion rotate ---------- */
    var initFaq = function () {
        $('.faq-item').each(function () {
            var $item = $(this);
            var $body = $item.find('.accordion-collapse');
            $item.find('.faq-question').on('click', function () {
                var isOpen = $item.hasClass('active');
                $item.closest('.accordion').find('.faq-item').removeClass('active');
                if (!isOpen) $item.addClass('active');
            });
            $body.on('shown.bs.collapse hidden.bs.collapse', function () {
                if (!$body.hasClass('show')) {
                    $item.removeClass('active');
                }
            });
        });
    };
    initFaq();

    /* ---------- Parallax hero blobs ---------- */
    var heroParallax = function () {
        var $blobs = $('.hero .blob, .page-header .blob');
        if (!$blobs.length || isMobile()) return;
        var y = $(window).scrollTop();
        $blobs.each(function (i) {
            var speed = 0.12 + (i * 0.04);
            $(this).css('transform', 'translateY(' + (y * speed) + 'px)');
        });
    };

    var parallaxTicking = false;
    $(window).on('scroll', function () {
        if (!parallaxTicking) {
            requestAnimationFrame(function () {
                heroParallax();
                parallaxTicking = false;
            });
            parallaxTicking = true;
        }
    });

    /* ---------- Animate section eyebrows with count ---------- */
    // Nudge hero pills to subtle independent float via CSS only (already handled).

    /* ---------- Equal height on load / resize ---------- */
    var bindEqualHeights = function () {
        $('.service-card, .doctor-card, .feature-item, .contact-card').css('height', '');
        $('.row').each(function () {
            var $cards = $(this).find('.service-card, .doctor-card, .feature-item, .contact-card').not('.height-set');
            if ($cards.length > 1 && !isMobile()) {
                var maxH = 0;
                $cards.each(function () {
                    maxH = Math.max(maxH, $(this).outerHeight());
                });
                $cards.css('height', maxH);
            }
        });
    };
    $(window).on('load resize', bindEqualHeights);

})(jQuery);
