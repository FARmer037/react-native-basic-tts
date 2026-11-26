
import React, { useEffect, useState } from 'react';

import {
    View,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    StatusBar,
} from 'react-native';

import AppText from '../components/AppText';
import TTSControls from '../components/TTSControls';

import ttsService from '../services/ttsService';
import { LANGUAGES } from '../constants/languages';
import theme from '../styles/theme';

const HomeScreen = () => {
    const [text, setText] = useState(LANGUAGES.THAI.sample);
    const [language, setLanguage] = useState('th-TH');

    const [isReady, setIsReady] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [status, setStatus] = useState('กำลังเตรียมระบบ...');
    const [error, setError] = useState('');

    useEffect(() => {
        let mounted = true;

        const startTTS = async () => {
            try {
                await ttsService.initialize();

                if (mounted) {
                    setIsReady(true);
                    setStatus('พร้อมใช้งาน');
                }
            } catch (e) {
                if (mounted) {
                    setError(e.message || 'ไม่สามารถเริ่มต้น TTS ได้');
                    setStatus('Initialization Failed');
                }
            }
        };

        const startListener = ttsService.addEventListener(
            'tts-start',
            () => {
                setIsSpeaking(true);
                setStatus('กำลังอ่านข้อความ...');
                setError('');
            },
        );

        const finishListener = ttsService.addEventListener(
            'tts-finish',
            () => {
                setIsSpeaking(false);
                setStatus('อ่านข้อความเสร็จแล้ว');
            },
        );

        const cancelListener = ttsService.addEventListener(
            'tts-cancel',
            () => {
                setIsSpeaking(false);
                setStatus('หยุดการอ่านแล้ว');
            },
        );

        const errorListener = ttsService.addEventListener(
            'tts-error',
            event => {
                setIsSpeaking(false);
                setStatus('เกิดข้อผิดพลาด');
                setError(event.message || 'TTS Error');
            },
        );

        startTTS();

        return () => {
            mounted = false;

            startListener.remove();
            finishListener.remove();
            cancelListener.remove();
            errorListener.remove();

            ttsService.stop();
        };
    }, []);

    const handleSpeak = async () => {
        if (!text.trim() || !isReady) {
            return;
        }

        try {
            setError('');
            setStatus('กำลังส่งคำสั่ง...');
            await ttsService.speak(text, language);
        } catch (e) {
            setIsSpeaking(false);
            setStatus('เกิดข้อผิดพลาด');
            setError(e.message || 'ไม่สามารถอ่านข้อความได้');
        }
    };

    const handleStop = async () => {
        try {
            await ttsService.stop();
            setIsSpeaking(false);
            setStatus('หยุดการอ่านแล้ว');
        } catch (e) {
            setError(e.message);
        }
    };

    const handleClear = () => {
        setText('');
        setError('');
    };

    const handleLanguageChange = lang => {
        setLanguage(lang);
        setText(
            lang === 'th-TH'
                ? LANGUAGES.THAI.sample
                : LANGUAGES.ENGLISH.sample,
        );
        setError('');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar
                backgroundColor={theme.colors.background}
                barStyle="dark-content"
            />

            <View style={styles.container}>
                <View style={styles.header}>
                    <AppText style={styles.title}>
                        Text to Speech
                    </AppText>
                    <AppText style={styles.subtitle}>
                        Thai / English Voice Demo
                    </AppText>
                </View>

                <View style={styles.card}>
                    <AppText style={styles.label}>
                        Select Language
                    </AppText>

                    <View style={styles.languageRow}>
                        <TouchableOpacity
                            style={[
                                styles.languageButton,
                                language === 'th-TH' && styles.activeLanguage,
                            ]}
                            onPress={() => handleLanguageChange('th-TH')}
                        >
                            <AppText
                                style={[
                                    styles.languageText,
                                    language === 'th-TH' && styles.activeLanguageText,
                                ]}
                            >
                                ภาษาไทย
                            </AppText>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.languageButton,
                                language === 'en-US' && styles.activeLanguage,
                            ]}
                            onPress={() => handleLanguageChange('en-US')}
                        >
                            <AppText
                                style={[
                                    styles.languageText,
                                    language === 'en-US' && styles.activeLanguageText,
                                ]}
                            >
                                English
                            </AppText>
                        </TouchableOpacity>
                    </View>

                    <AppText style={styles.label}>
                        Enter Your Text
                    </AppText>

                    <TextInput
                        style={styles.input}
                        value={text}
                        onChangeText={setText}
                        multiline
                        textAlignVertical="top"
                        placeholder="พิมพ์ข้อความที่ต้องการอ่าน..."
                        placeholderTextColor="#90A4AE"
                    />

                    <TTSControls
                        onSpeak={handleSpeak}
                        onStop={handleStop}
                        onClear={handleClear}
                        isSpeaking={isSpeaking}
                        disabled={!isReady || !text.trim()}
                    />
                </View>

                <View style={styles.statusContainer}>
                    <View
                        style={[
                            styles.statusDot,
                            {
                                backgroundColor: error
                                    ? theme.colors.danger
                                    : isReady
                                        ? theme.colors.success
                                        : theme.colors.disabled
                            },
                        ]}
                    />

                    <AppText style={styles.statusText}>
                        {status}
                    </AppText>
                </View>

                {!!error && (
                    <AppText style={styles.errorText}>
                        {error}
                    </AppText>
                )}

                <AppText style={styles.footer}>
                    Powered by Native Text to Speech
                </AppText>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    container: {
        flex: 1,
        padding: theme.spacing.md,
    },
    header: {
        marginTop: 24,
        marginBottom: 24,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    subtitle: {
        color: theme.colors.secondaryText,
        marginTop: 4,
    },
    card: {
        backgroundColor: theme.colors.white,
        padding: theme.spacing.md,
        borderRadius: theme.radius.lg,
        gap: 14,
    },
    label: {
        fontSize: 15,
        fontWeight: 'bold',
    },
    languageRow: {
        flexDirection: 'row',
        gap: 10,
    },
    languageButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: theme.radius.sm,
        backgroundColor: '#EDF1F5',
        alignItems: 'center',
    },
    activeLanguage: {
        backgroundColor: theme.colors.primary,
    },
    languageText: {
        color: theme.colors.text,
    },
    activeLanguageText: {
        color: theme.colors.white,
    },
    input: {
        minHeight: 150,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.radius.md,
        padding: 12,
        fontSize: 16,
        color: theme.colors.text,
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 20,
    },
    statusDot: {
        width: 9,
        height: 9,
        borderRadius: 5,
    },
    statusText: {
        fontSize: 13,
        color: theme.colors.secondaryText,
    },
    errorText: {
        marginTop: 8,
        color: theme.colors.danger,
        fontSize: 13,
    },
    footer: {
        marginTop: 'auto',
        textAlign: 'center',
        color: theme.colors.secondaryText,
        fontSize: 12,
    },
});

export default HomeScreen;
