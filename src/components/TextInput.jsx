import { useState } from "react";

export function TextInput(){
    <input type="text" />
    const [text, setText] = useState('');
        if(text.length > 20) {
            alert("El texto es demasiado largo. Máximo 20 caracteres.");
            setText(text.slice(0, 20));
        }
        
        
    const onChange = (e) => setText(e.target.value);

    return (
        <div>
            <input
                type="text"
                value={text}
                onChange={onChange}
            />
            <p> Escribiste: {text}</p>
            <p> Cantidad de caracteres: Total: {text.length} caracteres.</p>
        </div>
        
    );
}