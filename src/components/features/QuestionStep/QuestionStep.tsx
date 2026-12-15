import type { Question } from '@/types';
import { useState } from 'react';
import { Button } from '@/components/ui/Button/Button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import styles from './QuestionStep.module.css';

type QuestionStepProps = {
    question: Question;
    value?: string;
    step: number;
    total: number;
    onChange: (value: string) => void;
    onNext: () => void;
    onBack: () => void;
};

const ICON_SIZE = 14;

export const QuestionStep = (props: QuestionStepProps) => {
    const [error, setError] = useState(false);

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!props.value) {
            setError(true);
            return;
        }

        props.onNext();
    };

    return (
        <form className={styles.QuestionStep} onSubmit={handleSubmit}>
            <p className={styles.QuestionStep__textMuted}>
                Krok {props.step} ze {props.total}
            </p>
            <progress
                className={styles.QuestionStep__progress}
                value={props.step}
                max={props.total}
                aria-label={'Postup'}
            />

            <fieldset className={styles.QuestionStep__fieldset}>
                <legend>
                    <h2 className={styles.QuestionStep__title}>{props.question.label}</h2>
                </legend>
                <div className={styles.QuestionStep__options}>
                    {props.question.options.map((opt) => (
                        <label className={styles.QuestionStep__option} key={opt.value}>
                            <input
                                type={'radio'}
                                className={styles.QuestionStep__input}
                                name={props.question.id}
                                value={opt.value}
                                checked={props.value === opt.value}
                                onChange={() => {
                                    props.onChange(opt.value);
                                    setError(false);
                                }}
                            />
                            <span className={styles.QuestionStep__text}>
                                <span className={styles.QuestionStep__label}>{opt.label}</span>
                                {opt.description && (
                                    <span className={styles.QuestionStep__textMuted}>
                                        {opt.description}
                                    </span>
                                )}
                            </span>
                        </label>
                    ))}
                </div>
            </fieldset>

            {error && (
                <p className={styles.QuestionStep__error} role={'alert'}>
                    Vyberte prosím jednu z možností.
                </p>
            )}

            <div className={styles.QuestionStep__buttons}>
                <Button onClick={props.onBack} variant={'transparent'}>
                    <span className={styles.QuestionStep__buttonWrapper}>
                        <ArrowLeft width={ICON_SIZE} height={ICON_SIZE} />
                        Zpět
                    </span>
                </Button>
                <Button variant={'blue'} type={'submit'}>
                    <span className={styles.QuestionStep__buttonWrapper}>
                        {props.step === props.total ? 'Zobrazit výsledky' : 'Pokračovat'}
                        <ArrowRight width={ICON_SIZE} height={ICON_SIZE} />
                    </span>
                </Button>
            </div>
        </form>
    );
};
