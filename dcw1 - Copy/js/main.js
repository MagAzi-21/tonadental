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
    $(document).on('click', '.topbar-lang .dropdown-item', function () {
        var lang = $(this).data('lang');
        if (lang) {
            localStorage.setItem('preferredLang', lang);
        }
        // Allow natural link navigation to target language page
    });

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

        // Service option picker
        $wizard.on('click', '.service-option', function () {
            $(this).closest('.row').find('.service-option').removeClass('selected');
            $(this).addClass('selected');
            $wizard.find('.rs-service').text($(this).find('h5').text().trim());
        });

        // Date input change
        $wizard.on('change', 'input[type="date"]', function () {
            var val = $(this).val();
            if (val) {
                $wizard.find('.rs-date').text(val);
            }
        });

        // Time select change
        $wizard.on('change', 'select.form-flat', function () {
            var val = $(this).val();
            if (val && val.includes('—')) {
                $wizard.find('.rs-time').text(val);
            }
        });

        // Live name sync
        $wizard.on('input', '.js-name', function () {
            var v = $(this).val() || 'Patient Name';
            $wizard.find('.rs-name').text(v);
        });

        // Live phone sync
        $wizard.on('input', 'input[type="tel"]', function () {
            var v = $(this).val() || '0938218888';
            $wizard.find('.rs-phone').text(v);
        });

        // CONFIRM & SUBMIT
        $wizard.on('click', '.js-confirm', function (e) {
            e.preventDefault();

            var pName = $wizard.find('.js-name').val() || $wizard.find('.rs-name').text() || 'Patient';
            var pPhone = $wizard.find('input[type="tel"]').val() || '0938218888';
            var pEmail = $wizard.find('input[type="email"]').val() || '';
            var pService = $wizard.find('.rs-service').text() || $wizard.find('.service-option.selected h5').text() || 'General Dental Checkup';
            var pDate = $wizard.find('input[type="date"]').val() || new Date().toISOString().split('T')[0];
            var pTime = $wizard.find('.rs-time').text() || $wizard.find('select.form-flat').val() || '10:00 AM';
            var pNotes = $wizard.find('textarea').val() || '';

            if (window.YenigistStore) {
                window.YenigistStore.addAppointment({
                    name: pName,
                    phone: pPhone,
                    email: pEmail,
                    service: pService,
                    date: pDate,
                    time: pTime,
                    notes: pNotes,
                    source: 'Website Booking Wizard'
                });
            }

            $panels.hide();
            $wizard.find('.wizard-success').fadeIn(400).css('display', 'block');
            $wizard.find('.step-indicator').find('.step').addClass('done');
            $progress[0].style.setProperty('--progress', '100%');
            $('html, body').animate({ scrollTop: $wizard.offset().top - 110 }, 500, 'easeInOutExpo');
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


    
    $('.booking-bar form').on('submit', function (e) {
        e.preventDefault();
        var sVal = $('#book-service').val() || 'General Dental Checkup';
        var dVal = $('#book-date').val() || new Date().toISOString().split('T')[0];
        var pVal = $('#book-phone').val() || '0938218888';

        if (window.YenigistStore) {
            window.YenigistStore.addAppointment({
                name: 'Website Quick Booking',
                phone: pVal,
                service: sVal,
                date: dVal,
                time: 'Morning Slot',
                source: 'Quick Booking Bar'
            });
        }
        alert('Thank you! Your appointment request has been received. Our reception team at Yenigist Dental Clinic will call ' + pVal + ' to confirm.');
    });


    
    /* ---------- Custom Yenigist Appointment Modal Notification ---------- */
    var I18N_NOTIF = {
        'en': {
            title: 'Appointment Request Received!',
            subtitle: 'Thank you for choosing Yenigist Speciality Dental Clinic.',
            bookingId: 'Reference ID',
            service: 'Service',
            date: 'Date',
            phone: 'Contact Phone',
            location: 'Location',
            locValue: 'Kazanchis, in front of Elilly Hotel',
            note: 'Our clinic reception desk will call your phone shortly to confirm your exact appointment slot.',
            callBtn: 'Call 0938218888',
            doneBtn: 'Great, Thank You!'
        },
        'amh': {
            title: 'የቀጠሮ ጥያቄዎ ደርሶናል!',
            subtitle: 'የየንግሥት ስፔሻሊቲ የጥርስ ክሊኒክን ስለመረጡ እናመሰግናለን።',
            bookingId: 'የቀጠሮ መለያ',
            service: 'የህክምና አይነት',
            date: 'የተመረጠ ቀን',
            phone: 'ስልክ ቁጥር',
            location: 'አድራሻ',
            locValue: 'ካዛንቺስ፣ ከኤሊሊ ሆቴል ፊት ለፊት',
            note: 'የክሊኒካችን የደንበኞች መቀበያ ቡድን የቀጠሮ ሰዓትዎን ለማረጋገጥ በቅርቡ በስልክ ይደውልልዎታል።',
            callBtn: '0938218888 ይደውሉ',
            doneBtn: 'እሺ፣ እናመሰግናለን'
        },
        'ara': {
            title: 'تم استلام طلب الموعد بنجاح!',
            subtitle: 'شكراً لاختيارك عيادة ينجيست التخصصية لطب الأسنان.',
            bookingId: 'رقم الحجز',
            service: 'الخدمة المطلوبة',
            date: 'التاريخ المحدد',
            phone: 'رقم الهاتف',
            location: 'الموقع',
            locValue: 'كازانتشيس، أمام فندق إليلي الدولي',
            note: 'سيتصل بك موظف الاستقبال لدينا قريباً لتأكيد الموعد.',
            callBtn: 'اتصل 0938218888',
            doneBtn: 'حسناً، شكراً'
        },
        'fra': {
            title: 'Demande de rendez-vous reçue !',
            subtitle: 'Merci d\'avoir choisi la clinique dentaire spécialisée Yenigist.',
            bookingId: 'N° de référence',
            service: 'Traitement',
            date: 'Date souhaitée',
            phone: 'Téléphone',
            location: 'Adresse',
            locValue: 'Kazanchis, en face de l\'hôtel Elilly',
            note: 'Notre équipe d\'accueil vous contactera très rapidement par téléphone pour confirmer votre créneau.',
            callBtn: 'Appeler 0938218888',
            doneBtn: 'Parfait, merci !'
        },
        'ita': {
            title: 'Richiesta di appuntamento ricevuta!',
            subtitle: 'Grazie per aver scelto la clinica dentistica specializzata Yenigist.',
            bookingId: 'Codice prenotazione',
            service: 'Prestazione',
            date: 'Data richiesta',
            phone: 'Telefono',
            location: 'Posizione',
            locValue: 'Kazanchis, di fronte all\'hotel Elilly',
            note: 'La nostra reception vi contatterà a breve al telefono per confermare l\'orario esatto.',
            callBtn: 'Chiama 0938218888',
            doneBtn: 'Perfetto, grazie !'
        },
        'spa': {
            title: '¡Solicitud de cita recibida!',
            subtitle: 'Gracias por elegir la Clínica Dental Especializada Yenigist.',
            bookingId: 'Nº de reserva',
            service: 'Servicio',
            date: 'Fecha preferida',
            phone: 'Teléfono',
            location: 'Ubicación',
            locValue: 'Kazanchis, frente al Hotel Elilly',
            note: 'Nuestro equipo de recepción le llamará muy pronto para confirmar su horario exacto.',
            callBtn: 'Llamar al 0938218888',
            doneBtn: '¡Entendido, gracias!'
        }
    };

    function getSiteLang() {
        var path = window.location.pathname.toLowerCase();
        if (path.includes('-amh')) return 'amh';
        if (path.includes('-ara')) return 'ara';
        if (path.includes('-fra')) return 'fra';
        if (path.includes('-ita')) return 'ita';
        if (path.includes('-spa')) return 'spa';
        return 'en';
    }

    function showCustomAppointmentModal(appt) {
        var lang = getSiteLang();
        var t = I18N_NOTIF[lang] || I18N_NOTIF['en'];

        var $overlay = $('#apptCustomModalOverlay');
        if (!$overlay.length) {
            var modalHtml = '<div id="apptCustomModalOverlay" class="appt-modal-overlay">' +
                '<div class="appt-modal-card">' +
                    '<div class="appt-modal-icon"><i class="bi bi-check-lg"></i></div>' +
                    '<h3 class="appt-modal-title" id="notifModalTitle"></h3>' +
                    '<p class="appt-modal-subtitle" id="notifModalSubtitle"></p>' +
                    '<div class="appt-summary-box">' +
                        '<div class="appt-summary-row"><span class="label"><i class="bi bi-tag-fill text-primary"></i> <span id="lblId"></span></span><span class="value" id="notifId"></span></div>' +
                        '<div class="appt-summary-row"><span class="label"><i class="bi bi-shield-plus text-primary"></i> <span id="lblService"></span></span><span class="value" id="notifService"></span></div>' +
                        '<div class="appt-summary-row"><span class="label"><i class="bi bi-calendar-event text-primary"></i> <span id="lblDate"></span></span><span class="value" id="notifDate"></span></div>' +
                        '<div class="appt-summary-row"><span class="label"><i class="bi bi-telephone-fill text-primary"></i> <span id="lblPhone"></span></span><span class="value" id="notifPhone"></span></div>' +
                        '<div class="appt-summary-row"><span class="label"><i class="bi bi-geo-alt-fill text-primary"></i> <span id="lblLoc"></span></span><span class="value" id="notifLoc"></span></div>' +
                    '</div>' +
                    '<p class="appt-modal-footer-note" id="notifFooterNote"></p>' +
                    '<div class="appt-modal-actions">' +
                        '<a href="tel:+251938218888" class="btn btn-outline-primary" id="notifCallBtn"><i class="bi bi-telephone-fill"></i> <span></span></a>' +
                        '<button type="button" class="btn btn-primary btn-glow" id="notifCloseBtn"></button>' +
                    '</div>' +
                '</div>' +
            '</div>';
            $('body').append(modalHtml);
            $overlay = $('#apptCustomModalOverlay');

            $overlay.on('click', function (e) {
                if ($(e.target).is('#apptCustomModalOverlay') || $(e.target).closest('#notifCloseBtn').length) {
                    $overlay.removeClass('active');
                }
            });
        }

        // Fill strings
        $('#notifModalTitle').text(t.title);
        $('#notifModalSubtitle').text(t.subtitle);
        $('#lblId').text(t.bookingId);
        $('#notifId').text(appt.id || 'APT-CONFIRMED');
        $('#lblService').text(t.service);
        $('#notifService').text(appt.service);
        $('#lblDate').text(t.date);
        $('#notifDate').text(appt.date);
        $('#lblPhone').text(t.phone);
        $('#notifPhone').text(appt.phone);
        $('#lblLoc').text(t.location);
        $('#notifLoc').text(t.locValue);
        $('#notifFooterNote').text(t.note);
        $('#notifCallBtn span').text(t.callBtn);
        $('#notifCloseBtn').text(t.doneBtn);

        $overlay.addClass('active');
    }

    /* ---------- Universal Booking Bar Submission Handler ---------- */
    function handleBookingBarSubmit(formElement) {
        var $form = $(formElement);
        var sVal = $form.find('#book-service, select').val() || 'General Dental Checkup & Consultation';
        var dVal = $form.find('#book-date, input[type="date"]').val() || new Date().toISOString().split('T')[0];
        var pVal = $form.find('#book-phone, input[type="tel"]').val() || '0938218888';

        var savedAppt = {
            id: 'APT-' + Math.floor(1000 + Math.random() * 9000),
            name: 'Website Patient (' + pVal + ')',
            phone: pVal,
            service: sVal,
            date: dVal,
            time: 'Morning Slot',
            notes: 'Booked via Quick Booking Bar',
            source: 'Quick Booking Bar'
        };

        if (window.YenigistStore) {
            savedAppt = window.YenigistStore.addAppointment(savedAppt);
        }

        // Show custom modal instead of generic alert
        showCustomAppointmentModal(savedAppt);
    }
);
        }

        alert('✅ Thank you! Your appointment request for ' + sVal + ' on ' + dVal + ' has been received. Our reception desk at Yenigist Dental Clinic will call ' + pVal + ' shortly to confirm.');
    }

    $(document).on('submit', 'form.booking-bar, .booking-bar form', function (e) {
        e.preventDefault();
        handleBookingBarSubmit(this);
    });

    $(document).on('click', '.booking-bar .btn, .booking-bar button, .booking-bar a', function (e) {
        e.preventDefault();
        var form = $(this).closest('form')[0];
        if (form) {
            handleBookingBarSubmit(form);
        }
    });

    /* ---------- Contact Page Form Submission Handler ---------- */
    $(document).on('submit', '.contact-form, form[action*="tel"]', function (e) {
        if ($(this).hasClass('booking-bar')) return; // handled above
        e.preventDefault();
        var name = $(this).find('input[type="text"]').val() || 'Website Visitor';
        var phone = $(this).find('input[type="tel"]').val() || '0938218888';
        var service = $(this).find('select').val() || 'General Dental Consultation';
        var msg = $(this).find('textarea').val() || '';

        if (window.YenigistStore) {
            window.YenigistStore.addAppointment({
                name: name,
                phone: phone,
                service: service,
                date: new Date().toISOString().split('T')[0],
                time: 'Contact Request',
                notes: msg,
                source: 'Contact Form'
            });
        }
        alert('✅ Thank you ' + name + '! Your request has been sent to our clinic reception. We will contact you at ' + phone + ' promptly.');
        this.reset();
    });

})(jQuery);
