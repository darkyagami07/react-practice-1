/**
 * Componente Contenedor Genérico: CollapsibleCard
 * Demuestra:
 * - Uso de la prop especial 'children'.
 * - Inversión de control: el contenedor no necesita saber qué contenido renderizará.
 */
import { useState } from 'react';

export function CollapsibleCard({ title, defaultOpen=true, children }) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <section style={styles.collapsibleCard}>
            <header style={styles.header}>
                <h3 style={styles.title}>{title}</h3>
                 <button onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? 'Ocultar' : 'Mostrar'}
                </button>
            </header>
            {isOpen && <div style={styles.body}>{children}</div>}
        </section>
    );
}

const styles = {
    collapsibleCard: {
        border: '1px solid #ccc',
        borderRadius: '4px',
        marginBottom: '16px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    },
    header: {
        backgroundColor: '#f5f5f5',
        padding: '10px',
        cursor: 'pointer',
    },
    title: {
        margin: 0,
        fontSize: '16px',
    },
    body: {
        padding: '10px',
    },
};