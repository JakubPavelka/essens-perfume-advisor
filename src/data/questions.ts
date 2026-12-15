import type { Question } from '@/types';

export const questions: Question[] = [
    {
        id: 'scentType',
        label: 'Jaký typ vůně vás láká?',
        options: [
            {
                value: 'floral',
                label: 'Květinová',
                description: 'Růže, jasmín, pivoňka',
            },
            {
                value: 'woody',
                label: 'Dřevitá',
                description: 'Cedr, santal, vetiver',
            },
            {
                value: 'fresh',
                label: 'Svěží',
                description: 'Citrusy, moře, zelené tóny',
            },
            {
                value: 'oriental',
                label: 'Orientální',
                description: 'Vanilka, ambra, koření',
            },
        ],
    },
    {
        id: 'occasion',
        label: 'Kdy ji budete nosit nejčastěji?',
        options: [
            { value: 'day', label: 'Přes den' },
            { value: 'work', label: 'Do práce' },
            { value: 'evening', label: 'Večer' },
            { value: 'special', label: 'Na zvláštní příležitosti' },
        ],
    },
    {
        id: 'intensity',
        label: 'Jak výrazná má být?',
        options: [
            { value: 'light', label: 'Jemná' },
            { value: 'medium', label: 'Střední' },
            { value: 'strong', label: 'Výrazná' },
        ],
    },
];
