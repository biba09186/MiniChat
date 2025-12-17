import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Message } from '../types';

interface MessageBubbleProps {
    message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
    const isUser = message.sender === 'user';
    
    return (
        <View style={[
            styles.container,
            isUser ? styles.userContainer : styles.botContainer
        ]}>
            <View style={[
                styles.bubble,
                isUser ? styles.userBubble : styles.botBubble
            ]}>
                <Text style={[
                    styles.text,
                    isUser ? styles.userText : styles.botText
                ]}>
                    {message.text}
                </Text>
                <Text style={[
                    styles.timestamp,
                    isUser ? styles.userTimestamp : styles.botTimestamp
                ]}>
                    {new Date(message.timestamp).toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                    })}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 4,
        paddingHorizontal: 12,
    },
    userContainer: {
        alignItems: 'flex-end',
    },
    botContainer: {
        alignItems: 'flex-start',
    },
    bubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 18,
        borderBottomLeftRadius: 4,
        borderBottomRightRadius: 4,
    },
    userBubble: {
        backgroundColor: '#007AFF',
        borderTopRightRadius: 4,
        borderTopLeftRadius: 18,
    },
    botBubble: {
        backgroundColor: '#E5E5EA',
        borderTopLeftRadius: 4,
        borderTopRightRadius: 18,
    },
    text: {
        fontSize: 16,
        lineHeight: 20,
    },
    userText: {
        color: 'white',
    },
    botText: {
        color: 'black',
    },
    timestamp: {
        fontSize: 10,
        marginTop: 4,
        opacity: 0.7,
    },
    userTimestamp: {
        color: 'white',
        textAlign: 'right',
    },
    botTimestamp: {
        color: 'black',
        textAlign: 'left',
    },
});