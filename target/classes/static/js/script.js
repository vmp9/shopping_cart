$(function(){
    
    // Ensure proper navbar spacing on page load
    function adjustContentForNavbar() {
        var navbarHeight = $('.navbar').outerHeight();
        $('body').css('padding-top', navbarHeight + 'px');
    }
    
    // Call on load and resize
    adjustContentForNavbar();
    $(window).resize(adjustContentForNavbar);
    
    // Add loading animation function
    function showLoading(element) {
        var originalText = element.html();
        element.data('original-text', originalText);
        element.html('<i class="fas fa-spinner fa-spin"></i> Processing...');
        element.prop('disabled', true);
    }
    
    function hideLoading(element) {
        var originalText = element.data('original-text');
        element.html(originalText);
        element.prop('disabled', false);
    }
    
    // Enhanced form focus effects (lightweight)
    $('.form-control').on('focus', function() {
        $(this).parent().addClass('focused');
    });
    
    $('.form-control').on('blur', function() {
        $(this).parent().removeClass('focused');
    });
    
    // Form value state tracking
    $('.form-control').each(function() {
        if ($(this).val()) {
            $(this).addClass('has-value');
        }
    });
    
    $('.form-control').on('input', function() {
        if ($(this).val()) {
            $(this).addClass('has-value');
        } else {
            $(this).removeClass('has-value');
        }
    });

    // User Register validation
    var $userRegister = $("#userRegister");

    $userRegister.validate({
        errorClass: "error",
        validClass: "valid",
        errorElement: "div",
        errorPlacement: function(error, element) {
            error.addClass('error-message');
            error.insertAfter(element);
        },
        highlight: function(element, errorClass, validClass) {
            $(element).addClass(errorClass).removeClass(validClass);
            $(element).closest('.form-group').addClass('has-error');
        },
        unhighlight: function(element, errorClass, validClass) {
            $(element).removeClass(errorClass).addClass(validClass);
            $(element).closest('.form-group').removeClass('has-error').addClass('has-success');
        },
        rules: {
            name: {
                required: true,
                lettersonly: true
            },
            email: {
                required: true,
                space: true,
                email: true
            },
            mobileNumber: {
                required: true,
                space: true,
                numericOnly: true,
                minlength: 10,
                maxlength: 12
            },
            password: {
                required: true,
                space: true,
                minlength: 6
            },
            confirmpassword: {
                required: true,
                space: true,
                equalTo: '#pass'
            },
            address: {
                required: true,
                all: true
            },
            city: {
                required: true,
                space: true
            },
            state: {
                required: true
            },
            pincode: {
                required: true,
                space: true,
                numericOnly: true,
                minlength: 6,
                maxlength: 6
            },
            img: {
                required: true
            }
        },
        messages: {
            name: {
                required: 'Full name is required',
                lettersonly: 'Please enter a valid name (letters only)'
            },
            email: {
                required: 'Email address is required',
                space: 'Spaces are not allowed',
                email: 'Please enter a valid email address'
            },
            mobileNumber: {
                required: 'Mobile number is required',
                space: 'Spaces are not allowed',
                numericOnly: 'Please enter numbers only',
                minlength: 'Mobile number must be at least 10 digits',
                maxlength: 'Mobile number cannot exceed 12 digits'
            },
            password: {
                required: 'Password is required',
                space: 'Spaces are not allowed',
                minlength: 'Password must be at least 6 characters'
            },
            confirmpassword: {
                required: 'Please confirm your password',
                space: 'Spaces are not allowed',
                equalTo: 'Passwords do not match'
            },
            address: {
                required: 'Address is required',
                all: 'Please enter a valid address'
            },
            city: {
                required: 'City is required',
                space: 'Spaces are not allowed'
            },
            state: {
                required: 'State is required'
            },
            pincode: {
                required: 'Pincode is required',
                space: 'Spaces are not allowed',
                numericOnly: 'Please enter numbers only',
                minlength: 'Pincode must be 6 digits',
                maxlength: 'Pincode must be 6 digits'
            },
            img: {
                required: 'Profile image is required'
            }
        },
        submitHandler: function(form) {
            var submitBtn = $(form).find('button[type="submit"]');
            showLoading(submitBtn);
            form.submit();
        }
    });

    // Orders Validation
    var $orders = $("#orders");

    $orders.validate({
        errorClass: "error",
        validClass: "valid",
        errorElement: "div",
        errorPlacement: function(error, element) {
            error.addClass('error-message');
            error.insertAfter(element);
        },
        highlight: function(element, errorClass, validClass) {
            $(element).addClass(errorClass).removeClass(validClass);
            $(element).closest('.form-group').addClass('has-error');
        },
        unhighlight: function(element, errorClass, validClass) {
            $(element).removeClass(errorClass).addClass(validClass);
            $(element).closest('.form-group').removeClass('has-error').addClass('has-success');
        },
        rules: {
            firstName: {
                required: true,
                lettersonly: true
            },
            lastName: {
                required: true,
                lettersonly: true
            },
            email: {
                required: true,
                space: true,
                email: true
            },
            mobileNo: {
                required: true,
                space: true,
                numericOnly: true,
                minlength: 10,
                maxlength: 12
            },
            address: {
                required: true,
                all: true
            },
            city: {
                required: true,
                space: true
            },
            state: {
                required: true
            },
            pincode: {
                required: true,
                space: true,
                numericOnly: true,
                minlength: 6,
                maxlength: 6
            },
            paymentType: {
                required: true
            }
        },
        messages: {
            firstName: {
                required: 'First name is required',
                lettersonly: 'Please enter a valid name'
            },
            lastName: {
                required: 'Last name is required',
                lettersonly: 'Please enter a valid name'
            },
            email: {
                required: 'Email address is required',
                space: 'Spaces are not allowed',
                email: 'Please enter a valid email address'
            },
            mobileNo: {
                required: 'Mobile number is required',
                space: 'Spaces are not allowed',
                numericOnly: 'Please enter numbers only',
                minlength: 'Mobile number must be at least 10 digits',
                maxlength: 'Mobile number cannot exceed 12 digits'
            },
            address: {
                required: 'Address is required',
                all: 'Please enter a valid address'
            },
            city: {
                required: 'City is required',
                space: 'Spaces are not allowed'
            },
            state: {
                required: 'State is required'
            },
            pincode: {
                required: 'Pincode is required',
                space: 'Spaces are not allowed',
                numericOnly: 'Please enter numbers only',
                minlength: 'Pincode must be 6 digits',
                maxlength: 'Pincode must be 6 digits'
            },
            paymentType: {
                required: 'Please select a payment method'
            }
        },
        submitHandler: function(form) {
            var submitBtn = $(form).find('button[type="submit"]');
            showLoading(submitBtn);
            form.submit();
        }
    });

    // Reset Password Validation
    var $resetPassword = $("#resetPassword");

    $resetPassword.validate({
        errorClass: "error",
        validClass: "valid",
        errorElement: "div",
        errorPlacement: function(error, element) {
            error.addClass('error-message');
            error.insertAfter(element);
        },
        highlight: function(element, errorClass, validClass) {
            $(element).addClass(errorClass).removeClass(validClass);
            $(element).closest('.form-group').addClass('has-error');
        },
        unhighlight: function(element, errorClass, validClass) {
            $(element).removeClass(errorClass).addClass(validClass);
            $(element).closest('.form-group').removeClass('has-error').addClass('has-success');
        },
        rules: {
            password: {
                required: true,
                space: true,
                minlength: 6
            },
            confirmPassword: {
                required: true,
                space: true,
                equalTo: '[name="password"]'
            }
        },
        messages: {
            password: {
                required: 'New password is required',
                space: 'Spaces are not allowed',
                minlength: 'Password must be at least 6 characters'
            },
            confirmPassword: {
                required: 'Please confirm your new password',
                space: 'Spaces are not allowed',
                equalTo: 'Passwords do not match'
            }
        },
        submitHandler: function(form) {
            var submitBtn = $(form).find('button[type="submit"]');
            showLoading(submitBtn);
            form.submit();
        }
    });

    // Button loading states for forms
    $('form').on('submit', function() {
        var submitBtn = $(this).find('button[type="submit"]');
        if (!$(this).valid || $(this).valid()) {
            showLoading(submitBtn);
        }
    });

    // Search form enhancement
    $('.search-form, form[action="/products"]').on('submit', function() {
        var searchBtn = $(this).find('button[type="submit"]');
        showLoading(searchBtn);
    });

    // Add to cart animation
    $('a[href*="/user/addCart"]').on('click', function(e) {
        var $this = $(this);
        var originalText = $this.html();
        
        $this.html('<i class="fas fa-spinner fa-spin"></i> Adding...');
        
        // Allow the link to proceed normally after a brief delay
        setTimeout(function() {
            $this.html('<i class="fas fa-check"></i> Added!');
            $this.addClass('btn-success').removeClass('btn-danger');
        }, 500);
    });

    // Password visibility toggle
    $('input[type="password"]').each(function() {
        var $input = $(this);
        var $wrapper = $('<div class="password-wrapper position-relative"></div>');
        $input.wrap($wrapper);
        
        var $toggle = $('<span class="password-toggle position-absolute" style="right: 10px; top: 50%; transform: translateY(-50%); cursor: pointer; z-index: 5;"><i class="fas fa-eye text-muted"></i></span>');
        $input.after($toggle);
        
        $toggle.on('click', function() {
            var icon = $(this).find('i');
            
            if ($input.attr('type') === 'password') {
                $input.attr('type', 'text');
                icon.removeClass('fa-eye').addClass('fa-eye-slash');
            } else {
                $input.attr('type', 'password');
                icon.removeClass('fa-eye-slash').addClass('fa-eye');
            }
        });
    });

    // Smooth scrolling for anchor links
    $('a[href*="#"]').not('[href="#"]').on('click', function(e) {
        var target = $(this.hash);
        if (target.length) {
            e.preventDefault();
            var navbarHeight = $('.navbar').outerHeight() || 70;
            $('html, body').animate({
                scrollTop: target.offset().top - navbarHeight - 20
            }, 800);
        }
    });

    // Auto-dismiss alerts
    $('.alert').each(function() {
        var $alert = $(this);
        setTimeout(function() {
            $alert.fadeOut(500, function() {
                $(this).remove();
            });
        }, 5000);
    });

    // Quantity controls for cart items
    $(document).on('click', '.quantity-btn', function() {
        var $input = $(this).siblings('input[type="number"]');
        var currentVal = parseInt($input.val()) || 1;
        var min = parseInt($input.attr('min')) || 1;
        var max = parseInt($input.attr('max')) || 999;
        
        if ($(this).hasClass('quantity-plus') && currentVal < max) {
            $input.val(currentVal + 1);
        } else if ($(this).hasClass('quantity-minus') && currentVal > min) {
            $input.val(currentVal - 1);
        }
        
        // Trigger change event for any listeners
        $input.trigger('change');
    });

    // Image preview for file uploads
    $('input[type="file"]').on('change', function() {
        var input = this;
        var $preview = $(input).siblings('.image-preview');
        
        if (!$preview.length) {
            $preview = $('<div class="image-preview mt-2"></div>').insertAfter(input);
        }
        
        if (input.files && input.files[0]) {
            var reader = new FileReader();
            reader.onload = function(e) {
                $preview.html('<img src="' + e.target.result + '" class="img-thumbnail" style="max-width: 200px; max-height: 200px;">');
            };
            reader.readAsDataURL(input.files[0]);
        } else {
            $preview.empty();
        }
    });

    // Scroll to top functionality
    var $scrollTop = $('<button class="scroll-to-top btn btn-primary position-fixed" style="bottom: 20px; right: 20px; z-index: 1000; display: none; border-radius: 50%; width: 50px; height: 50px;"><i class="fas fa-arrow-up"></i></button>');
    $('body').append($scrollTop);
    
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $scrollTop.fadeIn();
        } else {
            $scrollTop.fadeOut();
        }
    });
    
    $scrollTop.on('click', function() {
        $('html, body').animate({scrollTop: 0}, 800);
        return false;
    });

    // Product search with enter key
    $('input[name="ch"]').on('keypress', function(e) {
        if (e.which === 13) {
            $(this).closest('form').submit();
        }
    });

    // Category filter active state
    $('.list-group-item').on('click', function() {
        $('.list-group-item').removeClass('active');
        $(this).addClass('active');
    });

    // Navbar collapse on mobile after click
    $('.navbar-nav a').on('click', function() {
        if ($(window).width() < 768) {
            $('.navbar-collapse').collapse('hide');
        }
    });

    // Prevent double-click on forms
    $('form').on('submit', function() {
        $(this).find('button[type="submit"]').prop('disabled', true);
    });

    // Initialize tooltips if Bootstrap is available
    if (typeof bootstrap !== 'undefined') {
        var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }

    // Fix image loading errors
    $('img').on('error', function() {
        $(this).attr('src', '/img/placeholder.png');
    });

});

// Enhanced custom validation methods
jQuery.validator.addMethod('lettersonly', function(value, element) {
    return this.optional(element) || /^[^-\s][a-zA-Z_\s-]+$/.test(value);
});

jQuery.validator.addMethod('space', function(value, element) {
    return this.optional(element) || /^[^-\s]+$/.test(value);
});

jQuery.validator.addMethod('all', function(value, element) {
    return this.optional(element) || /^[^-\s][a-zA-Z0-9_,.\s-]+$/.test(value);
});

jQuery.validator.addMethod('numericOnly', function(value, element) {
    return this.optional(element) || /^[0-9]+$/.test(value);
});

// Phone number validation for Indian numbers
jQuery.validator.addMethod('phoneIN', function(value, element) {
    return this.optional(element) || /^(\+91|91|0)?[6-9]\d{9}$/.test(value);
});

// Strong password validation
jQuery.validator.addMethod('strongPassword', function(value, element) {
    return this.optional(element) || /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/.test(value);
});

// Document ready - minimal animations
$(document).ready(function() {
    // Ensure navbar positioning is correct
    setTimeout(function() {
        var navbarHeight = $('.navbar').outerHeight();
        $('body').css('padding-top', navbarHeight + 'px');
    }, 100);
    
    // Add fade-in effect to main content
    $('section, .container').css('opacity', '0').animate({'opacity': '1'}, 600);
});

// Window load event
$(window).on('load', function() {
    // Final navbar adjustment
    var navbarHeight = $('.navbar').outerHeight();
    $('body').css('padding-top', navbarHeight + 'px');
    
    // Hide any loading spinners
    $('.loading, .spinner').fadeOut();
});