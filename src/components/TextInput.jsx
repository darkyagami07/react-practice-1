import { useState } from "react";

export function TextInput(){
    <input type="text" />
    const [text, setText] = useState('');

    const onChange = (e) => setText(e.target.value);

    return (
        <div>
            <input
                type="text"
                value={text}
                onChange={onChange}
            />
            <p>{text.length} caracteres</p>
        </div>
        
    );
}