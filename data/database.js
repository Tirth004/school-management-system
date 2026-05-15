/**
 * SDK Core: Database Layer
 * Handles all localStorage interactions for the School Management System
 */

const DB_NAME = 'SMS_DATABASE';

const INITIAL_DATA = {
    students: [],
    teachers: [],
    classes: [],
    attendance: [],
    exams: [],
    fees: [],
    settings: {
        schoolName: 'Antigravity Academy',
        currency: 'USD'
    }
};

export const Database = {
    /**
     * Initialize database if not exists
     */
    init() {
        if (!localStorage.getItem(DB_NAME)) {
            localStorage.setItem(DB_NAME, JSON.stringify(INITIAL_DATA));
        }
    },

    /**
     * Get all data from a specific collection
     */
    getCollection(collection) {
        const db = JSON.parse(localStorage.getItem(DB_NAME));
        return db[collection] || [];
    },

    /**
     * Save a collection back to storage
     */
    saveCollection(collection, data) {
        const db = JSON.parse(localStorage.getItem(DB_NAME));
        db[collection] = data;
        localStorage.setItem(DB_NAME, JSON.stringify(db));
    },

    /**
     * Add an item to a collection
     */
    add(collection, item) {
        const data = this.getCollection(collection);
        const newItem = { ...item, id: Date.now().toString() };
        data.push(newItem);
        this.saveCollection(collection, data);
        return newItem;
    },

    /**
     * Update an item in a collection
     */
    update(collection, id, updatedFields) {
        const data = this.getCollection(collection);
        const index = data.findIndex(item => item.id === id);
        if (index !== -1) {
            data[index] = { ...data[index], ...updatedFields };
            this.saveCollection(collection, data);
            return true;
        }
        return false;
    },

    /**
     * Delete an item from a collection
     */
    delete(collection, id) {
        let data = this.getCollection(collection);
        data = data.filter(item => item.id !== id);
        this.saveCollection(collection, data);
    },

    /**
     * Find items by query
     */
    find(collection, queryFn) {
        const data = this.getCollection(collection);
        return data.filter(queryFn);
    }
};
