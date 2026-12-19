// Local-first persistence for GAP Brinjal Training Portal.
// No privileged Supabase credentials belong in browser code.
// Cloud sync can be reintroduced only with a public anon/publishable key and verified RLS.
const LOCAL_PROGRESS_KEY = 'gap_br_completed_lessons_v1';
const LOCAL_RECORDS_KEY = 'gap_br_farm_records_v1';

function readLocalJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
        console.warn('Local data could not be read:', error);
        return fallback;
    }
}

function writeLocalJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error('Local data could not be saved:', error);
        if (typeof showToast === 'function') {
            showToast('এই ডিভাইসে তথ্য সংরক্ষণ করা যায়নি। জায়গা খালি করে আবার চেষ্টা করুন।');
        }
        return false;
    }
}

const db = {
    async saveCompletedLesson(lessonId) {
        const ids = readLocalJSON(LOCAL_PROGRESS_KEY, []);
        if (!ids.includes(lessonId)) ids.push(lessonId);
        writeLocalJSON(LOCAL_PROGRESS_KEY, ids);
    },

    async removeCompletedLesson(lessonId) {
        const ids = readLocalJSON(LOCAL_PROGRESS_KEY, []);
        writeLocalJSON(LOCAL_PROGRESS_KEY, ids.filter(id => id !== lessonId));
    },

    async getCompletedLessons() {
        const ids = readLocalJSON(LOCAL_PROGRESS_KEY, []);
        return Array.isArray(ids) ? ids : [];
    },

    async saveFarmRecord(record) {
        const records = readLocalJSON(LOCAL_RECORDS_KEY, []);
        records.unshift({ id: Date.now(), ...record });
        writeLocalJSON(LOCAL_RECORDS_KEY, records);
    },

    async getFarmRecords() {
        const records = readLocalJSON(LOCAL_RECORDS_KEY, []);
        return Array.isArray(records) ? records : [];
    }
};
