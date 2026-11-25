import { Counter } from './components/Counter';
import { TextInput } from './components/TextInput';
import './App.css';

function App() {
  return (
    <main style={{ padding: '24px', textAlign: 'center' }}>
      <h1>Lección 02: Gestión de Estado y Eventos</h1>
      <p style={{ color: '#888', marginBottom: '24px' }}>
        El estado permite que los componentes sean dinámicos e interactivos.
      </p>

      {/* Renderizamos dos instancias independientes para verificar el aislamiento del estado */}
      <Counter initialCount={0} step={1} />
      <Counter initialCount={1000} step={7} />
      {/* <Counter initialCount={5} step={10} />
      <Counter initialCount={1000} step={7} /> */}
      <TextInput />
      
    </main>
  );
}

export default App;