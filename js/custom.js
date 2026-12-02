// ==================== [MÔ_ĐUN: GUILD_SHELL_CONTROLS] ====================
// Điều khiển thanh điều hướng trái (Sidebar), slider danh mục và cuộn trang
// cho Công hội Hoa Hướng Dương; đã vá lỗi '$window' và bỏ icon FontAwesome.
(function ($) {
  'use strict';

  $(document).on('click', '#sidebarToggle', function (e) {
    e.preventDefault();
    $('body').toggleClass('sidebar-toggled');
    $('.sidebar').toggleClass('toggled');
  });

  $('body.fixed-nav .sidebar').on('mousewheel DOMMouseScroll wheel', function (e) {
    if ($(window).width() > 768) {
      var e0 = e.originalEvent;
      var delta = e0.wheelDelta || -e0.detail;
      this.scrollTop += (delta < 0 ? 1 : -1) * 30;
      e.preventDefault();
    }
  });

  var categoryCarousel = $('.owl-carousel-category');
  if (categoryCarousel.length > 0 && typeof categoryCarousel.owlCarousel === 'function') {
    categoryCarousel.owlCarousel({
      items: 6,
      lazyLoad: false,
      pagination: false,
      loop: true,
      autoPlay: 3000,
      navigation: true,
      stopOnHover: true,
      navigationText: ['[Trước]', '[Sau]']
    });
  }

  var authSlider = $('.owl-carousel-login');
  if (authSlider.length > 0 && typeof authSlider.owlCarousel === 'function') {
    authSlider.owlCarousel({
      items: 1,
      lazyLoad: false,
      pagination: true,
      autoPlay: 4000,
      loop: true,
      singleItem: true,
      navigation: false,
      stopOnHover: true,
      navigationText: ['[Trước]', '[Sau]']
    });
  }

  if (typeof $.fn.tooltip === 'function') {
    $('[data-toggle="tooltip"]').tooltip();
  }

  $(document).on('scroll', function () {
    if ($(this).scrollTop() > 100) {
      $('.scroll-to-top').fadeIn();
    } else {
      $('.scroll-to-top').fadeOut();
    }
  });

  $(document).on('click', 'a.scroll-to-top', function (event) {
    var targetSelector = $(this).attr('href');
    var $target = targetSelector ? $(targetSelector) : $();
    if ($target.length) {
      $('html, body').stop().animate({ scrollTop: $target.offset().top }, 550, 'swing');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    event.preventDefault();
  });
})(jQuery);
// ==================== [/MÔ_ĐUN: GUILD_SHELL_CONTROLS] ====================