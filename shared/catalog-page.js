/*
 * Página inicial de quizzes.enoque.dev: monta os cartões a partir de
 * /shared/catalog.js e cuida do idioma.
 *
 * Idioma: contrato de /shared/prefs.js (preferredLanguage = 'pt' | 'en', em
 * cookie no domínio enoque.dev), o mesmo da página principal, do blog e dos quizzes.
 */
(function () {
    'use strict';

    const STORAGE_KEY = 'preferredLanguage';
    const LEGACY_CODES = { 'pt-BR': 'pt' };

    const STRINGS = {
        pt: {
            htmlLang: 'pt-BR',
            title: 'Quizzes · enoque.dev',
            description: 'Quizzes de programação do enoque.dev: responda, veja as explicações e aprenda.',
            backToSite: 'enoque.dev',
            switchLanguage: 'English',
            switchLanguageLabel: 'English: mudar o idioma para inglês',
            kicker: 'enoque.dev',
            heading: 'Quizzes',
            lead: 'Escolha um quiz, responda e veja uma explicação curta a cada pergunta.',
            listLabel: 'Quizzes disponíveis',
            count: '{n} perguntas'
        },
        en: {
            htmlLang: 'en',
            title: 'Quizzes · enoque.dev',
            description: 'Programming quizzes from enoque.dev: answer, read the explanations and learn.',
            backToSite: 'enoque.dev',
            switchLanguage: 'Português',
            switchLanguageLabel: 'Português: change the language to Portuguese',
            kicker: 'enoque.dev',
            heading: 'Quizzes',
            lead: 'Pick a quiz, answer it and read a short explanation after each question.',
            listLabel: 'Available quizzes',
            count: '{n} questions'
        }
    };

    const prefs = window.enoquePrefs || { get: function () { return null; }, set: function () {} };
    const catalog = window.QUIZ_CATALOG || [];

    function detect() {
        let saved = prefs.get(STORAGE_KEY);
        if (saved && LEGACY_CODES[saved]) {
            saved = LEGACY_CODES[saved];
            prefs.set(STORAGE_KEY, saved);
        }
        if (saved && STRINGS[saved]) return saved;
        const browser = (navigator.language || '').toLowerCase();
        return browser.indexOf('pt') === 0 ? 'pt' : 'en';
    }

    let lang = detect();

    function t(key, params) {
        const value = STRINGS[lang][key];
        return value.replace(/\{(\w+)\}/g, function (match, name) {
            return params && name in params ? params[name] : match;
        });
    }

    function h(tag, attrs, children) {
        const el = document.createElement(tag);
        Object.keys(attrs || {}).forEach(function (name) {
            if (name === 'text') el.textContent = attrs[name];
            else el.setAttribute(name, attrs[name]);
        });
        (children || []).forEach(function (child) { el.appendChild(child); });
        return el;
    }

    function card(quiz) {
        return h('li', { class: 'quiz-card' }, [
            h('h2', { class: 'quiz-card-title' }, [
                h('a', { href: '/' + quiz.id + '/', text: quiz.title[lang] })
            ]),
            h('p', { class: 'quiz-card-description', text: quiz.description[lang] }),
            h('ul', { class: 'meta' }, [h('li', { text: t('count', { n: quiz.questions }) })])
        ]);
    }

    function render() {
        const app = document.getElementById('app');
        app.replaceChildren(h('div', { class: 'screen' }, [
            h('p', { class: 'kicker', text: t('kicker') }),
            h('h1', { text: t('heading') }),
            h('p', { class: 'lead', text: t('lead') }),
            h('ul', { class: 'quiz-list', 'aria-label': t('listLabel') }, catalog.map(card))
        ]));
    }

    const langToggle = document.getElementById('lang-toggle');

    function applyLanguage() {
        document.documentElement.lang = t('htmlLang');
        document.title = t('title');
        const meta = document.querySelector('meta[name="description"]');
        if (meta) meta.setAttribute('content', t('description'));
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            el.textContent = t(el.getAttribute('data-i18n'));
        });
        langToggle.textContent = t('switchLanguage');
        langToggle.setAttribute('aria-label', t('switchLanguageLabel'));
        langToggle.setAttribute('lang', lang === 'pt' ? 'en' : 'pt-BR');
    }

    langToggle.addEventListener('click', function () {
        lang = lang === 'pt' ? 'en' : 'pt';
        prefs.set(STORAGE_KEY, lang);
        applyLanguage();
        render();
    });

    applyLanguage();
    render();
})();
