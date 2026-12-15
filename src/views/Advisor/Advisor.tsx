import { useReducer } from 'react';
import { IntroScreen } from '@/components/features/IntroScreen/IntroScreen';
import { stepsReducer, initialState, INTRO, RESULTS } from '@/state/stepsReducer';
import { questions } from '@/data/questions';
import { QuestionStep } from '@/components/features/QuestionStep/QuestionStep';
import { ResultList } from '@/components/features/ResultList/ResultList';
import { AnimatePresence, motion } from 'motion/react';
import styles from './Advisor.module.css';

export const Advisor = () => {
    const [{ answers, step }, dispatch] = useReducer(stepsReducer, initialState);

    const renderScreen = () => {
        if (step === INTRO) {
            return <IntroScreen onClick={() => dispatch({ type: 'start' })} />;
        }

        if (step === RESULTS) {
            return (
                <ResultList answers={answers} onResetClick={() => dispatch({ type: 'restart' })} />
            );
        }

        const question = questions[step];

        return (
            <QuestionStep
                question={question}
                value={answers[question.id]}
                step={step + 1}
                total={questions.length}
                onChange={(value) => dispatch({ type: 'answer', id: question.id, value })}
                onNext={() => dispatch({ type: 'next' })}
                onBack={() => dispatch({ type: 'back' })}
            />
        );
    };

    return (
        <main className={styles.Advisor}>
            <section className={styles.Advisor__card}>
                <AnimatePresence mode={'wait'} initial={false}>
                    <motion.div
                        key={step}
                        className={styles.Advisor__screen}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {renderScreen()}
                    </motion.div>
                </AnimatePresence>
            </section>
        </main>
    );
};
