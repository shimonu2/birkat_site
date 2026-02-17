import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { fetchProducts, fetchCategories } from '../services/api';
import ProductCard from '../components/ProductCard';
import PageWrapper from '../components/PageWrapper';
import { staggerChildren } from '../utils/animationUtils';

const Catalog = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const catalogRef = useRef(null);

    const activeCategoryId = searchParams.get('category');
    const searchTerm = searchParams.get('search');

    const filteredProducts = products.filter(p => {
        // Filter by Category
        const matchCategory = activeCategoryId
            ? p.category_id === parseInt(activeCategoryId)
            : true;

        // Filter by Search Term
        const matchSearch = searchTerm
            ? p.name.includes(searchTerm) || (p.description && p.description.includes(searchTerm))
            : true;

        return matchCategory && matchSearch;
    }).sort((a, b) => {
        // Custom Sort Logic...
        const getPriority = (categoryId) => {
            if ([35, 37].includes(categoryId)) return 1;
            if (categoryId === 31) return 2;
            if (categoryId === 44) return 3;
            if (categoryId === 45) return 4;
            return 5;
        };

        const priorityA = getPriority(a.category_id);
        const priorityB = getPriority(b.category_id);

        if (priorityA !== priorityB) {
            return priorityA - priorityB;
        }

        // Secondary sort by name
        return a.name.localeCompare(b.name, 'he');
    });

    useGSAP(() => {
        // Filter Buttons Stagger
        staggerChildren(catalogRef.current, '.filters button', 0.05);

        // Products Stagger (re-run when products update)
        if (filteredProducts.length > 0) {
            staggerChildren(catalogRef.current, '.product-card', 0.05);
        }
    }, { scope: catalogRef, dependencies: [filteredProducts] });

    useEffect(() => {
        const loadData = async () => {
            try {
                const [productsData, categoriesData] = await Promise.all([
                    fetchProducts(),
                    fetchCategories()
                ]);
                setProducts(productsData);
                setCategories(categoriesData);
            } catch (error) {
                console.error('Failed to load catalog data', error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    const handleCategoryClick = (categoryId) => {
        const newParams = new URLSearchParams(searchParams);
        if (categoryId === null) {
            newParams.delete('category');
        } else {
            newParams.set('category', categoryId);
        }
        setSearchParams(newParams);
    };

    if (loading) {
        return (
            <div className="container" style={{ padding: 'var(--spacing-xl) 0', textAlign: 'center' }}>
                <p>טוען מוצרים...</p>
            </div>
        );
    }



    return (
        <PageWrapper>
            <div ref={catalogRef} className="catalog-page container" style={{ padding: 'var(--spacing-xl) 0' }}>
                <h1 className="text-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                    {searchTerm ? `תוצאות חיפוש: "${searchTerm}"` : 'קטלוג מוצרים'}
                </h1>

                {/* Category Filter */}
                <div className="filters text-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <button
                        className={!activeCategoryId ? 'active' : ''}
                        onClick={() => handleCategoryClick(null)}
                        style={{
                            margin: '0 var(--spacing-sm)',
                            padding: '8px 16px',
                            border: !activeCategoryId ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-full)',
                            backgroundColor: !activeCategoryId ? 'var(--color-primary)' : 'white',
                            color: !activeCategoryId ? 'white' : 'var(--color-text-main)'
                        }}
                    >
                        הכל
                    </button>
                    {categories.map(category => (
                        <button
                            key={category.id}
                            onClick={() => handleCategoryClick(category.id)}
                            style={{
                                margin: '0 var(--spacing-sm)',
                                padding: '8px 16px',
                                border: activeCategoryId === String(category.id) ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-full)',
                                backgroundColor: activeCategoryId === String(category.id) ? 'var(--color-primary)' : 'white',
                                color: activeCategoryId === String(category.id) ? 'white' : 'var(--color-text-main)'
                            }}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                {filteredProducts.length > 0 ? (
                    <div className="products-grid" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: 'var(--spacing-lg)'
                    }}>
                        {filteredProducts.map(product => (
                            <div className="product-card" key={product.id}>
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center" style={{ fontSize: '18px', marginTop: 'var(--spacing-xl)' }}>
                        לא נמצאו מוצרים התואמים את החיפוש.
                    </p>
                )}
            </div>
        </PageWrapper>
    );
};

export default Catalog;
