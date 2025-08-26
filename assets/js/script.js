
document.addEventListener('DOMContentLoaded', function () {

    // Create the Intersection Observer callback function
    const observerCallback = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Add the "visible" class to trigger the CSS animation when the element is in view
          entry.target.classList.add('visible');
        } else {
          // Optionally, remove the "visible" class if you want to reset the animation when exiting the viewport
          entry.target.classList.remove('visible');
        }
      });
    };
  
    // Set up the Intersection Observer
    const options = {
      threshold: 0.5, // Trigger when 50% of the element is in view
    };
  
    const observer = new IntersectionObserver(observerCallback, options);
  
    // Observe elements with the classes: fade-in, zoom-in, slide-up, fade-in-left, fade-in-right, rotate, scale-up, bounce
    const elementsToAnimate = document.querySelectorAll('.fade-in, .zoom-in, .slide-up, .fade-in-left, .fade-in-right, .rotate, .scale-up, .bounce');
    elementsToAnimate.forEach(element => {
      observer.observe(element);
    });
});

//owl carosal
$(document).ready(function(){
    $('.owl-carousel').owlCarousel({
        loop: true,
        margin: 10,
        responsiveClass: true,
        nav: true, // Keep navigation
        center: true,
      
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 3,
            },
            1000: {
                items: 3,
            }
        },
        autoplay: true, // Enable autoplay
        autoplayTimeout: 2500, // Duration in milliseconds (3 seconds)
        autoplayHoverPause: true, // Pause on hover
        onChanged: function(event) {
            $('.owl-item').removeClass('center'); // Reset center class
            var currentIndex = event.item.index; // Index of the current item
            $('.owl-item').eq(currentIndex).addClass('center'); // Set the new center item
        }
    }); 
});
