import { ref, get, set, onValue } from "firebase/database";
import { database } from "./firebaseConfig.js";

// Realtime sync of history
export function getSearchHistory(uid, callback) {
    if (!uid) return;
    const userRef = ref(database, `users/${uid}/searchHistory`);
    onValue(userRef, (snapshot) => {
        const data = snapshot.val();
        callback(data ? Object.values(data) : []);
    });
}

// Add term to search history
export async function saveSearchTerm(uid, term) {
    if (!uid || !term.trim()) return;
    const cleanTerm = term.trim();
    const userRef = ref(database, `users/${uid}/searchHistory`);
    const snapshot = await get(userRef);
    const data = snapshot.val() || [];

    const updated = [cleanTerm, ...data.filter((t) => t !== cleanTerm)].slice(0, 5);
    await set(userRef, updated);
}

// Remove specific term
export async function deleteSearchTerm(uid, termToDelete) {
    if (!uid) return;
    const userRef = ref(database, `users/${uid}/searchHistory`);
    const snapshot = await get(userRef);
    const data = snapshot.val() || [];
    const updated = data.filter((t) => t !== termToDelete);
    await set(userRef, updated);
}
