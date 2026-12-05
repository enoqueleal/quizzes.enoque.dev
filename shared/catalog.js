/*
 * Catálogo de quizzes: a única lista a editar para publicar um quiz novo.
 * Cada entrada é uma pasta na raiz do repositório (o caminho é /<id>/).
 * Os cartões aparecem na ordem desta lista.
 * `questions` é o número de perguntas exibido no cartão.
 */
window.QUIZ_CATALOG = [
    {
        id: 'design-patterns',
        questions: 5,
        title: { pt: 'Design Patterns', en: 'Design Patterns' },
        description: {
            pt: 'Teste seus conhecimentos sobre os padrões de projeto catalogados pelo GoF.',
            en: 'Test your knowledge of the design patterns cataloged by the GoF.'
        }
    },
    {
        id: 'aws',
        questions: 5,
        title: { pt: 'AWS', en: 'AWS' },
        description: {
            pt: 'Teste seus conhecimentos sobre os principais serviços da AWS.',
            en: 'Test your knowledge of the main AWS services.'
        }
    }
];
