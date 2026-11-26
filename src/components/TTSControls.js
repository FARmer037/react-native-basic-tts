
import React from 'react';
import {
    View,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import AppText from './AppText';
import theme from '../styles/theme';

const TTSControls = ({
    onSpeak,
    onStop,
    onClear,
    isSpeaking,
    disabled,
}) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[
                    styles.button,
                    styles.speakButton,
                    disabled && styles.disabled,
                ]}
                onPress={onSpeak}
                disabled={disabled}
                activeOpacity={0.8}
            >
                <AppText style={styles.primaryText}>
                    {isSpeaking ? 'กำลังอ่าน...' : '▶  Speak'}
                </AppText>
            </TouchableOpacity>

            <View style={styles.secondaryRow}>
                <TouchableOpacity
                    style={[styles.button, styles.stopButton]}
                    onPress={onStop}
                    activeOpacity={0.8}
                >
                    <AppText style={styles.secondaryText}>
                        ■  Stop
                    </AppText>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.clearButton]}
                    onPress={onClear}
                    activeOpacity={0.8}
                >
                    <AppText style={styles.secondaryText}>
                        Clear
                    </AppText>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        gap: 12,
    },
    button: {
        height: 50,
        borderRadius: theme.radius.md,
        alignItems: 'center',
        justifyContent: 'center',
    },
    speakButton: {
        backgroundColor: theme.colors.primary,
    },
    stopButton: {
        flex: 1,
        backgroundColor: '#FCEAEA',
    },
    clearButton: {
        flex: 1,
        backgroundColor: '#EDF1F5',
    },
    secondaryRow: {
        flexDirection: 'row',
        gap: 12,
    },
    primaryText: {
        color: theme.colors.white,
        fontSize: 16,
    },
    secondaryText: {
        color: theme.colors.text,
        fontSize: 15,
    },
    disabled: {
        opacity: 0.5,
    },
});

export default TTSControls;
