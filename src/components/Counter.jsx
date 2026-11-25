import { useState } from 'react';
import { TextInput } from './TextInput';

/**
 * Componente: Counter
 * Demuestra:
 * - Declaración de estado local con useState.
 * - Manejadores de eventos onClick.
 * - Actualización funcional del estado (prev => prev + step).
 * - Prop opcional min = 0 y max = 50 al componente counter).
 */
export function Counter({ initialCount = 0, step = 1, min=0, max = 50}) {
    const [count, setCount] = useState(initialCount);

    const handleIncrement = () => {
        debugger
        if(count<max)  // ACÁ SE DETERMINA QUE EL CONTADOR NO PUEDE SUBIR DEL MÁXIMO
            setCount((prev) => prev + step);
        else alert("No se puede subir por encima del máximo")
    };

    const handleDecrement = () => {
        if(count>min)  // ACÁ SE DETERMINA QUE EL CONTADOR NO PUEDE BAJAR DEL MÍNIMO
            setCount((prev) => prev - step);
        else alert("No se puede bajar por debajo del mínimo")
    };

    const handleMultiplier = () => {
        if(count<max)  // ACÁ SE DETERMINA QUE EL CONTADOR NO PUEDE SUBIR DEL MÁXIMO
            setCount((prev) => prev * step);
        else alert("No se puede subir por encima del máximo")
    }

    const handleDivider = () => {
        setCount((prev) => prev / step);
    }

    const handleReset = () => {
        setCount(initialCount);
    };

    return (
        <div style={styles.card}>
            <h3 style={styles.title}>Contador</h3>
            <p style={styles.display}>{count}</p>
            <div style={styles.buttonGroup}>
                <button onClick={handleDecrement} style={styles.button}>
                    -{step}
                </button>
                <button onClick={handleIncrement} style={styles.button}>
                    +{step}
                </button>
                <button onClick={handleReset} style={{ ...styles.button, backgroundColor: '#4b5563' }}>
                    Reiniciar
                </button>
                <button onClick={handleMultiplier} style={styles.button}>
                    x{step}
                </button>
                <button onClick={handleDivider} style={styles.button}>
                    /{step}
                </button>
            
            </div> 
                {/* // AL COMENTAR ESTO, HACE QUE EL TEXTINPUT SOLO APAREZCA AL FINAL Y NO REPETIDO */}
                {/* <TextInput /> */}
        </div>
    );
}

const styles = {
    card: {
        padding: '20px',
        borderRadius: '12px',
        backgroundColor: '#1e1e1e',
        color: '#fff',
        maxWidth: '320px',
        margin: '16px auto',
        textAlign: 'center',
        border: '1px solid #ad0707',
    },
    title: {
        margin: '0 0 12px 0',
        fontSize: '1.2rem',
    },
    display: {
        fontSize: '3rem',
        fontWeight: 'bold',
        margin: '8px 0 16px 0',
        color: '#d10e0e',
    },
    buttonGroup: {
        display: 'flex',
        gap: '8px',
        justifyContent: 'center',
    },
    button: {
        padding: '8px 16px',
        fontSize: '1rem',
        borderRadius: '6px',
        border: 'none',
        backgroundColor: '#9c1616',
        color: '#fff',
        cursor: 'pointer',
    },
};