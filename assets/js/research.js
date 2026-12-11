(function () {
    'use strict';

    var browser = document.getElementById('browse-research');
    if (!browser) return;

    var reset = document.getElementById('research-reset');
    var resultCount = document.getElementById('research-result-count');
    var empty = document.getElementById('research-empty');
    var statusButtons = toArray(browser.querySelectorAll('[data-research-filter]'));
    var chips = toArray(browser.querySelectorAll('[data-tag]'));
    var sections = toArray(document.querySelectorAll('[data-research-section]'));
    var tagLinks = toArray(document.querySelectorAll('[data-research-paper] [data-tag-link]'));
    var tagSets = toArray(document.querySelectorAll('[data-tag-set]'));

    function toArray(list) { return Array.prototype.slice.call(list); }

    var papers = toArray(document.querySelectorAll('[data-research-paper]')).map(function (el) {
        var section = el.closest('[data-research-section]');
        return {
            el: el,
            status: section ? section.dataset.researchSection : 'all',
            tags: (el.dataset.tags || '').split(/\s+/).filter(Boolean)
        };
    });

    var tagGroup = {};
    chips.forEach(function (chip) { tagGroup[chip.dataset.tag] = chip.dataset.group; });
    // Direction cards filter on ids that have no chip of their own.
    tagSets.forEach(function (card) {
        card.dataset.tagSet.split(',').forEach(function (tag) {
            if (tag && !tagGroup[tag]) tagGroup[tag] = 'direction';
        });
    });
    // Tags on paper rows filter too, without needing a chip.
    tagLinks.forEach(function (link) {
        var tag = link.dataset.tagLink;
        if (tag && !tagGroup[tag]) tagGroup[tag] = 'tag';
    });

    var state = { status: 'all', tags: [] };

    // A paper matches when it passes the status and, for every
    // tag group with a selection, has at least one of the selected tags.
    // `skip` leaves one facet out so counts show what choosing it would give.
    function matches(paper, skip) {
        skip = skip || {};
        if (!skip.status && state.status !== 'all' && paper.status !== state.status) return false;
        var byGroup = {};
        state.tags.forEach(function (tag) {
            var group = tagGroup[tag] || 'other';
            if (group === skip.group) return;
            (byGroup[group] = byGroup[group] || []).push(tag);
        });
        return Object.keys(byGroup).every(function (group) {
            return byGroup[group].some(function (tag) { return paper.tags.indexOf(tag) !== -1; });
        });
    }

    function count(test) {
        return papers.filter(test).length;
    }

    function setCount(el, value) {
        var slot = el.querySelector('.rf-count');
        if (slot) slot.textContent = value;
    }

    function syncUrl() {
        if (!window.history || !window.history.replaceState) return;
        var params = new URLSearchParams(window.location.search);
        ['q', 'status', 'tag'].forEach(function (key) { params.delete(key); });
        if (state.status !== 'all') params.set('status', state.status);
        if (state.tags.length) params.set('tag', state.tags.join(','));
        var qs = params.toString().replace(/%2C/gi, ',');
        window.history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : '') + window.location.hash);
    }

    function update(options) {
        var visible = 0;
        papers.forEach(function (paper) {
            var show = matches(paper);
            paper.el.hidden = !show;
            if (show) visible++;
        });
        sections.forEach(function (section) {
            var shown = toArray(section.querySelectorAll('[data-research-paper]')).filter(function (el) { return !el.hidden; });
            section.hidden = shown.length === 0;
            toArray(section.querySelectorAll('[data-research-paper]')).forEach(function (el) {
                el.classList.toggle('is-first', el === shown[0]);
                el.classList.toggle('is-last', el === shown[shown.length - 1]);
            });
            var counter = section.querySelector('[data-section-count]');
            if (counter) counter.textContent = shown.length + (shown.length === 1 ? ' paper' : ' papers');
        });

        statusButtons.forEach(function (button) {
            var value = button.dataset.researchFilter;
            button.setAttribute('aria-pressed', String(value === state.status));
            setCount(button, count(function (paper) {
                return matches(paper, { status: true }) && (value === 'all' || paper.status === value);
            }));
        });

        chips.forEach(function (chip) {
            var tag = chip.dataset.tag;
            var active = state.tags.indexOf(tag) !== -1;
            var n = count(function (paper) {
                return paper.tags.indexOf(tag) !== -1 && matches(paper, { group: chip.dataset.group });
            });
            chip.setAttribute('aria-pressed', String(active));
            chip.disabled = !active && n === 0;
            setCount(chip, n);
        });

        tagLinks.forEach(function (link) {
            link.classList.toggle('is-active', state.tags.indexOf(link.dataset.tagLink) !== -1);
        });

        tagSets.forEach(function (card) {
            var active = card.dataset.tagSet.split(',').every(function (tag) {
                return state.tags.indexOf(tag) !== -1;
            });
            card.classList.toggle('is-active', active);
            card.setAttribute('aria-current', active ? 'true' : 'false');
        });

        var filtered = state.status !== 'all' || state.tags.length;
        resultCount.textContent = filtered
            ? visible + ' of ' + papers.length + ' papers'
            : papers.length + ' papers';
        reset.hidden = !filtered;
        browser.hidden = !filtered;
        empty.hidden = visible !== 0;

        if (!options || !options.silent) syncUrl();

        // Refresh lazy images and the section navigation after the list changes.
        window.dispatchEvent(new Event('scroll'));
        if (window.jQuery && window.jQuery.fn.scrollspy) {
            window.jQuery('body').scrollspy('refresh');
        }
    }

    function clearAll() {
        state.status = 'all';
        state.tags = [];
        update();
    }

    function toggleTag(tag) {
        var i = state.tags.indexOf(tag);
        if (i === -1) state.tags.push(tag); else state.tags.splice(i, 1);
        update();
    }

    statusButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            state.status = button.dataset.researchFilter;
            update();
        });
    });

    chips.forEach(function (chip) {
        chip.addEventListener('click', function () { toggleTag(chip.dataset.tag); });
    });

    // A tag on a paper row filters the list to that tag.
    tagLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
            event.preventDefault();
            var tag = link.dataset.tagLink;
            state.tags = state.tags.length === 1 && state.tags[0] === tag ? [] : [tag];
            update();
            browser.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // Research interest cards apply their set of tags, or clear it when already active.
    tagSets.forEach(function (card) {
        card.addEventListener('click', function (event) {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
            event.preventDefault();
            var wasActive = card.classList.contains('is-active');
            state.status = 'all';
            state.tags = wasActive ? [] : card.dataset.tagSet.split(',').filter(function (tag) {
                return Object.prototype.hasOwnProperty.call(tagGroup, tag);
            });
            update();
            if (!wasActive) browser.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    reset.addEventListener('click', clearAll);
    toArray(browser.querySelectorAll('[data-research-clear]')).forEach(function (button) {
        button.addEventListener('click', clearAll);
    });

    // Restore filters from the URL, e.g. /research?tag=causal-inference
    var params = new URLSearchParams(window.location.search);
    var status = params.get('status');
    if (status === 'manuscripts' || status === 'published') state.status = status;
    state.tags = (params.get('tag') || '').split(',').filter(function (tag) {
        return Object.prototype.hasOwnProperty.call(tagGroup, tag);
    });

    update({ silent: true });

    if (state.tags.length || state.status !== 'all') {
        window.requestAnimationFrame(function () {
            browser.scrollIntoView({ block: 'start' });
        });
    }
}());
