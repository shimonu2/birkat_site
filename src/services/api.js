import axios from 'axios';
import { stripHtml } from '../utils/stringUtils';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Helper to parse CSV-like JSON response { columns: [...], rows: [...] }
const parseCsvResponse = (data) => {
    if (!data || !data.rows) return [];
    const { rows, columns } = data;

    // Check if rows are already objects
    if (rows.length > 0 && typeof rows[0] === 'object' && !Array.isArray(rows[0])) {
        return rows;
    }

    // If rows are arrays, map them using columns
    if (!columns) return rows;

    return rows.map(row => {
        const obj = {};
        columns.forEach((col, index) => {
            obj[col] = row[index];
        });
        return obj;
    });
};

export const fetchCategories = async () => {
    try {
        // Use CSV endpoint to get is_active field
        const response = await api.get('/csv/categories');
        const parsedCategories = parseCsvResponse(response.data);

        return parsedCategories
            .filter(c => c.is_active === '1')
            .map(c => ({
                ...c,
                id: parseInt(c.id),
                description: stripHtml(c.description),
            }));
    } catch (error) {
        console.error('Error fetching categories from CSV:', error);
        // Fallback to standard endpoint if CSV fails (though it lacks is_active)
        try {
            const response = await api.get('/categories');
            // Handle { success: true, data: [...] } format
            const data = response.data.data ? response.data.data : response.data;
            return data.map(c => ({ ...c, description: stripHtml(c.description) }));
        } catch (innerError) {
            console.error('Error fetching categories fallback:', innerError);
            return [
                { id: 1, name: 'דגי ים' },
                { id: 2, name: 'דגי בריכה' },
                { id: 3, name: 'פירות ים' },
                { id: 30, name: 'יינות' },
            ];
        }
    }
};

export const fetchProducts = async () => {
    try {
        // 1. Fetch Categories first to know which are active
        const activeCategories = await fetchCategories();
        // Create a Set of active category IDs for O(1) lookup
        // Handle potential string/number mismatch by storing both or normalizing
        const activeCategoryIds = new Set(activeCategories.map(c => parseInt(c.id)));

        // 2. Fetch Products
        const response = await api.get('/csv/products');
        const parsedProducts = parseCsvResponse(response.data);

        // 3. Filter products:
        //    - Must be active (is_active !== '0')
        //    - Must belong to an active category
        //    - Must not be hidden
        return parsedProducts
            .filter(p => {
                const isActive = !p.is_active || p.is_active !== '0';
                const isHidden = p.is_hidden === '1';
                const categoryId = parseInt(p.category_id || 0);
                // Note: category_id in products might be "30.0" so parseInt handles it
                const isCategoryActive = activeCategoryIds.has(categoryId);

                return isActive && !isHidden && isCategoryActive;
            })
            .map(p => ({
                ...p,
                id: parseInt(p.id),
                price: parseFloat(p.price || 0),
                category_id: parseInt(p.category_id || 0),
                // Use local images if available (by replacing remote URL with local path)
                image: p.image ? `/images/${p.image.split('/').pop()}` : '/logo.png',
                description: stripHtml(p.description),
                sale_text: stripHtml(p.sale_text), // Clean HTML from sale text too if present
            }));
    } catch (error) {
        console.error('Error fetching products from CSV:', error);
        // Mock fallback
        return [
            { id: 1, name: 'סלמון נורבגי', price: 120, image: 'https://placehold.co/400x300?text=Salmon', category_id: 1, description: 'פילה סלמון טרי' },
            { id: 2, name: 'דניס טרי', price: 85, image: 'https://placehold.co/400x300?text=Denis', category_id: 1, description: 'דניס שלם טרי' },
            { id: 3, name: 'לברק', price: 90, image: 'https://placehold.co/400x300?text=Lavrak', category_id: 1, description: 'לברק טרי' },
            { id: 4, name: 'טונה אדומה', price: 180, image: 'https://placehold.co/400x300?text=Tuna', category_id: 2, description: 'פילה טונה אדומה' },
        ];
    }
};

export const fetchCities = async () => {
    try {
        const response = await api.get('/cities');
        return response.data;
    } catch (error) {
        console.error('Error fetching cities:', error);
        return [];
    }
}

export const fetchCutTypes = async () => {
    try {
        const response = await api.get('/cut-types');
        // Handle { success: true, data: [...] } format
        const data = response.data.data ? response.data.data : response.data;
        return data;
    } catch (error) {
        console.error('Error fetching cut types:', error);
        return [
            { code: 'WHOLE', displayname: 'שלם' },
            { code: 'FILLET', displayname: 'פילה' },
            { code: 'SLICED', displayname: 'פרוס' }
        ];
    }
}

export const fetchProductById = async (id) => {
    try {
        const products = await fetchProducts();
        const product = products.find(p => p.id === parseInt(id));
        if (product) return product;
        throw new Error('Product not found');
    } catch (error) {
        console.error(`Error fetching product ${id}:`, error);
        return null;
    }
};

export const fetchArticles = async () => {
    try {
        const response = await api.get('/articles');
        // Handle { success: true, data: [...] } format
        const data = response.data.data ? response.data.data : response.data;
        return data;
    } catch (error) {
        console.error('Error fetching articles:', error);
        return [];
    }
}

export default api;
