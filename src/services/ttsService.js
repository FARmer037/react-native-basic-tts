
import Tts from 'react-native-tts';
import { DEFAULT_LANGUAGE } from '../constants/languages';

let initialized = false;

const ttsService = {
    async initialize() {
        if (initialized) {
            return true;
        }

        await Tts.getInitStatus();

        Tts.setDefaultRate(0.5);
        Tts.setDefaultPitch(1.0);

        initialized = true;

        return true;
    },

    async speak(text, language = DEFAULT_LANGUAGE) {
        const message = text?.trim();

        if (!message) {
            throw new Error('กรุณาระบุข้อความที่ต้องการอ่าน');
        }

        await this.initialize();

        try {
            await Tts.stop();
            await Tts.setDefaultLanguage(language);

            return Tts.speak(message);
        } catch (error) {
            console.log('TTS Speak Error:', error);
            throw error;
        }
    },

    async stop() {
        return Tts.stop();
    },

    async getVoices() {
        await this.initialize();
        return Tts.voices();
    },

    setRate(rate) {
        Tts.setDefaultRate(rate);
    },

    setPitch(pitch) {
        Tts.setDefaultPitch(pitch);
    },

    addEventListener(event, callback) {
        return Tts.addEventListener(event, callback);
    },
};

export default ttsService;
