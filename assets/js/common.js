// aHR0cHM6Ly9naXRodWIuY29tL2x1b3N0MjYvYWNhZGVtaWMtaG9tZXBhZ2U=
$(function () {
    lazyLoadOptions = {
        scrollDirection: 'vertical',
        effect: 'fadeIn',
        effectTime: 300,
        placeholder: "",
        onError: function(element) {
            console.log('[lazyload] Error loading ' + element.data('src'));
        },
        afterLoad: function(element) {
            if (element.is('img')) {
                // remove background-image style
                element.css('background-image', 'none');
                element.css('min-height', '0');
            } else if (element.is('div')) {
                // set the style to background-size: cover; 
                element.css('background-size', 'cover');
                element.css('background-position', 'center');
            }
        }
    }

    $('img.lazy, div.lazy:not(.always-load)').Lazy({visibleOnly: true, ...lazyLoadOptions});
    $('div.lazy.always-load').Lazy({visibleOnly: false, ...lazyLoadOptions});

    $('[data-toggle="tooltip"]').tooltip()

    var $grid = $('.grid').masonry({
        "percentPosition": true,
        "itemSelector": ".grid-item",
        "columnWidth": ".grid-sizer"
    });
    // layout Masonry after each image loads
    $grid.imagesLoaded().progress(function () {
        $grid.masonry('layout');
    });

    $(".lazy").on("load", function () {
        $grid.masonry('layout');
    });

    var bioButtons = document.querySelectorAll('[data-bio-perspective]');
    var bioPanels = document.querySelectorAll('[data-bio-panel]');

    if (bioButtons.length && bioPanels.length) {
        var savedPerspective = 'first';

        try {
            var storedPerspective = localStorage.getItem('bio-perspective');
            if (storedPerspective === 'first' || storedPerspective === 'third') {
                savedPerspective = storedPerspective;
            }
        } catch (error) {
            savedPerspective = 'first';
        }

        var setBioPerspective = function (perspective, shouldSave) {
            bioButtons.forEach(function (button) {
                var isActive = button.getAttribute('data-bio-perspective') === perspective;
                button.classList.toggle('is-active', isActive);
                button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            });

            bioPanels.forEach(function (panel) {
                panel.hidden = panel.getAttribute('data-bio-panel') !== perspective;
            });

            if (shouldSave) {
                try {
                    localStorage.setItem('bio-perspective', perspective);
                } catch (error) {
                    // The toggle still works when storage is unavailable.
                }
            }
        };

        bioButtons.forEach(function (button) {
            button.addEventListener('click', function () {
                setBioPerspective(button.getAttribute('data-bio-perspective'), true);
            });
        });

        setBioPerspective(savedPerspective, false);
    }

    document.querySelectorAll('a[href="#citation"]').forEach(function (link) {
        link.addEventListener('click', function () {
            var citation = document.getElementById('citation');
            if (citation && citation.tagName.toLowerCase() === 'details') {
                citation.open = true;
            }
        });
    });
})
