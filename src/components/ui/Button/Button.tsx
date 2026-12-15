import clsx from 'clsx';
import styles from './Button.module.css';

type ButtonProps = {
    children: React.ReactNode;
    onClick?: () => void;
    variant: 'blue' | 'transparent';
    type?: 'button' | 'submit';
};

export const Button = (props: ButtonProps) => {
    const type = props.type ?? 'button';

    return (
        <button
            className={clsx(styles.Button, props.variant === 'blue' && styles['Button--blue'])}
            onClick={props.onClick}
            type={type}
        >
            {props.children}
        </button>
    );
};
