import { questions } from '@/data/questions';
import type { Option, Product, QuestionId } from '@/types';

export function getProductTags(product: Product, questionId: QuestionId): Option[] {
    const question = questions.find((q) => q.id === questionId);
    if (!question) {
        return [];
    }

    return question.options.filter((opt) => product.tags[questionId].includes(opt.value));
}
