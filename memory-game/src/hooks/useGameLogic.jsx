import { useEffect, useState } from "react";

export const useGameLogic = (cardValues) => {
    const [cards, setCards] = useState([])
    const [flippedCards, setFlippedCards] = useState([])
    const [matches, setMatches] = useState([])
    const [score, setScore] = useState(0)
    const [moves, setMoves] = useState(0)
    const [isLocked, setIsLocked] = useState(false)

    const shuffleArray = (array) => {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    const initializeGame = () => {
        const shuffledValues = shuffleArray([...cardValues]);
        const initialCards = shuffledValues.map((value, index) => ({
            id: index,
            value,
            isFlipped: false,
            isMatched: false
        }));
        setCards(initialCards);
        setFlippedCards([]);
        setMatches([]);
        setScore(0);
        setMoves(0);
        setIsLocked(false);
    }

    useEffect(() => {
        initializeGame();
    }, []);

    const handleCardClick = (card) => {
        if (
            card.isFlipped ||
            card.isMatched ||
            isLocked ||
            flippedCards.length === 2
        ) {
            return
        }

        const newCards = cards.map((c) => {
            if (c.id === card.id) {
                return { ...c, isFlipped: true }
            }
            return c;
        });

        setCards(newCards);

        const newFlippedCards = [...flippedCards, card.id];
        setFlippedCards(newFlippedCards);

        if (newFlippedCards.length === 2) {
            setIsLocked(true);
            const firstCard = cards.find(c => c.id === newFlippedCards[0]);

            if (firstCard.value === card.value) {
                setTimeout(() => {
                    setMatches((prev) => [...prev, firstCard.id, card.id]);
                    setScore((prev) => prev + 1);
                    setCards((prev) =>
                        prev.map((c) => {
                            if (c.id === card.id || c.id === firstCard.id) {
                                return { ...c, isMatched: true };
                            }
                            return c;
                        })
                    );

                    setFlippedCards([]);
                    setIsLocked(false);
                }, 500);
            } else {
                setTimeout(() => {
                    setCards((prev) =>
                        prev.map((c) => {
                            if (newFlippedCards.includes(c.id)) {
                                return { ...c, isFlipped: false };
                            }
                            return c;
                        })
                    );
                    setIsLocked(false);
                    setFlippedCards([]);
                }, 1000);
            }

            setMoves((prev) => prev + 1);
        }
    }

    const isGameComplete = cards.length > 0 && matches.length === cardValues.length;
    
    return {
        cards,
        score,
        moves,
        isGameComplete,
        handleCardClick,
        initializeGame
    }
}
