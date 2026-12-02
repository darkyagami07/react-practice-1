import { Link } from 'react-router-dom';

export function Home() {
    const courses = [
        { id: 'react-basico', title: 'Fundamentos de React/%/&#%/&$%"/' },
        { id: 'react-avanzado', title: 'P4tr0n3s 4v4nz4d0s y Arquitectura' },
        { id: 'fullstack-js', title: 'Fullst4ck J4v4Scr1pt' },
    ];

    return (
        <div>
            <h2>Bienvenido al Portal de Cursos</h2>
            <p style={{ color: '#e91919' }}>
                Selecciona un curso para ver sus detalles mediante rutas dinámicas:
            </p>

            <div style={styles.grid}>
                {courses.map((course) => (
                    <div key={course.id} style={styles.card}>
                        <h3>{course.title}</h3>
                        <Link to={`/cursos/${course.id}`} style={styles.link}>
                            Check Subject →
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

const styles = {
    grid: {
        display: 'flex',
        gap: '16px',
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginTop: '20px',
    },
    card: {
        backgroundColor: '#8a0808',
        border: '1px solid #000000',
        borderRadius: '10px',
        padding: '20px',
        width: '240px',
        textAlign: 'left',
    },
    link: {
        display: 'inline-block',
        marginTop: '12px',
        color: '#38bdf8',
        textDecoration: 'none',
        fontWeight: 'bold',
    },
};