export type QuestionId = 'scentType' | 'occasion' | 'intensity';

export type Option = {
    value: string;
    label: string;
    description?: string;
};

export type Question = {
    id: QuestionId;
    label: string;
    options: Option[];
};

export type Answers = Partial<Record<QuestionId, string>>;

export type Product = {
    id: string;
    name: string;
    description: string;
    price: number;
    tags: Record<QuestionId, string[]>;
};
