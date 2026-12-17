type Quote = {
    id: number;
    author: string;
    quote: {
        en: string;
        es: string;
    };
};

export const dailyQuotes: Quote[] = [
    {
        id: 1,
        author: "Walt Disney",
        quote: {
            en: "If you can dream it, you can do it.",
            es: "Si puedes soñarlo, puedes hacerlo.",
        },
    },
    {
        id: 2,
        author: "Albert Einstein",
        quote: {
            en: "Imagination is more important than knowledge.",
            es: "La imaginación es más importante que el conocimiento.",
        },
    },
    {
        id: 3,
        author: "Maya Angelou",
        quote: {
            en: "You will face many defeats in life, but never let yourself be defeated.",
            es: "En la vida enfrentarás muchas derrotas, pero nunca te dejes vencer.",
        },
    },
    {
        id: 4,
        author: "Nelson Mandela",
        quote: {
            en: "It always seems impossible until it's done.",
            es: "Siempre parece imposible hasta que se hace.",
        },
    },
    {
        id: 5,
        author: "Helen Keller",
        quote: {
            en: "Alone we can do so little; together we can do so much.",
            es: "Solos podemos hacer tan poco; juntos podemos hacer mucho.",
        },
    },
    {
        id: 6,
        author: "Holstee Manifesto",
        quote: {
            en: "This is your life. Do what you love, and do it often.",
            es: "Esta es tu vida. Haz lo que amas, y hazlo a menudo.",
        },
    },
    {
        id: 7,
        author: "Unknown",
        quote: {
            en: "The only way to do great work is to love what you do.",
            es: "La única manera de hacer un gran trabajo es amar lo que haces.",
        },
    },
    {
        id: 8,
        author: "Unknown",
        quote: {
            en: "Believe you can and you're halfway there.",
            es: "Cree que puedes y ya estás a la mitad del camino.",
        },
    },
    {
        id: 9,
        author: "Unknown",
        quote: {
            en: "The struggle you're in today is developing the strength you need for tomorrow.",
            es: "La lucha en la que estás hoy está desarrollando la fuerza que necesitas para mañana.",
        },
    }
]