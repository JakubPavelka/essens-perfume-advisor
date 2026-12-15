import type { Answers, Product } from '@/types';
import { questions } from '@/data/questions';
import { recommend } from '@/lib/recommend';
import products from '@/data/products.json';
import { Button } from '@/components/ui/Button/Button';
import { getProductTags } from '@/lib/getProductTags';
import styles from './ResultList.module.css';

type ResultListProps = {
    answers: Answers;
    onResetClick: () => void;
};

export const ResultList = (props: ResultListProps) => {
    const selected = questions
        .map((q) => q.options.find((opt) => opt.value === props.answers[q.id]))
        .filter((opt) => opt !== undefined);
    const recommended = recommend(products as Product[], props.answers);

    return (
        <div className={styles.ResultList}>
            <p className={styles.ResultList__pinkText}>VAŠE DOPORUČENÍ</p>
            <h2 className={styles.ResultList__title}>Tyto vůně jsme vybrali pro vás</h2>
            <ul className={styles.ResultList__tags}>
                {selected.map((opt) => (
                    <li key={opt.value} className={styles.ResultList__tag}>
                        {opt.label}
                    </li>
                ))}
            </ul>
            <ul className={styles.ResultList__cardsWrapper}>
                {recommended.map((product) => (
                    <li key={product.id} className={styles.ResultList__card}>
                        <span className={styles.ResultList__cardImg}>OBRÁZEK</span>
                        <div className={styles.ResultList__cardContent}>
                            <p className={styles.ResultList__cardCategory}>
                                {getProductTags(product, 'scentType')
                                    .map((opt) => opt.label)
                                    .join(' - ')}
                            </p>
                            <h3 className={styles.ResultList__cardTitle}>{product.name}</h3>
                            <p className={styles.ResultList__cardDescription}>
                                {product.description}
                            </p>
                            <p className={styles.ResultList__cardPrice}>{product.price} Kč</p>
                        </div>
                    </li>
                ))}
            </ul>
            <span className={styles.ResultList__buttonReset}>
                <Button onClick={props.onResetClick} variant={'transparent'}>
                    Začít znovu
                </Button>
            </span>
        </div>
    );
};
