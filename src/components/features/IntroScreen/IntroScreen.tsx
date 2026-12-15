import { Button } from '@/components/ui/Button/Button';
import { ArrowRight } from 'lucide-react';
import styles from './IntroScreen.module.css';

type IntroScreenProps = {
    onClick: () => void;
};

export const IntroScreen = (props: IntroScreenProps) => (
    <>
        <p className={styles.IntroScreen__pinkText}>PARFÉMOVÝ PORADCE</p>
        <h1 className={styles.IntroScreen__title}>Najděte vůni přesně pro vás</h1>
        <p className={styles.IntroScreen__text}>
            Odpovězte na 3 otázky a my vám doporučíme ideální parfém
        </p>
        <Button onClick={props.onClick} variant={'blue'}>
            <span className={styles.IntroScreen__buttonWrapper}>
                Začít výběr
                <ArrowRight width={14} height={14} />
            </span>
        </Button>
    </>
);
