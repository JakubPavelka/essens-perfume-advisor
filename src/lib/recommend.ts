import type { Answers, Product } from '@/types';

export function scoreProduct(product: Product, answers: Answers) {
    let score = 0;

    if (product.tags.scentType.includes(answers.scentType ?? '')) {
        score += 3;
    }
    if (product.tags.occasion.includes(answers.occasion ?? '')) {
        score += 1;
    }
    if (product.tags.intensity.includes(answers.intensity ?? '')) {
        score += 1;
    }

    return score;
}

export function recommend(products: Product[], answers: Answers, limit = 3) {
    return [...products]
        .sort((a, b) => scoreProduct(b, answers) - scoreProduct(a, answers))
        .slice(0, limit);
}
