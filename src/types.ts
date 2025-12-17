export type Message = {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: number;
};

export type ChatScreenProps = {
    // Props si nécessaire
};