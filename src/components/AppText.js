
import React from 'react';
import { Text, StyleSheet } from 'react-native';

const AppText = ({ style, children, ...props }) => {
    return (
        <Text
            {...props}
            style={[styles.text, style]}
        >
            {children}
        </Text>
    );
};

const styles = StyleSheet.create({
    text: {
        fontSize: 16,
        color: '#263238',
    },
});

export default AppText;
