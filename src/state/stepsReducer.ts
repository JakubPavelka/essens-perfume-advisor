import { questions } from '@/data/questions';
import type { Answers, QuestionId } from '@/types';

export type State = { step: number; answers: Answers };

type Action =
    | { type: 'start' }
    | { type: 'answer'; id: QuestionId; value: string }
    | { type: 'next' }
    | { type: 'back' }
    | { type: 'restart' };

export const INTRO = -1;
export const RESULTS = questions.length;

export const initialState: State = { step: INTRO, answers: {} };

export function stepsReducer(state: State, action: Action): State {
    switch (action.type) {
        case 'start':
            return { ...state, step: 0 };
        case 'answer':
            return { ...state, answers: { ...state.answers, [action.id]: action.value } };
        case 'next':
            return { ...state, step: Math.min(state.step + 1, RESULTS) };
        case 'back':
            return { ...state, step: Math.max(state.step - 1, INTRO) };
        case 'restart':
            return initialState;
    }
}
