export function Contact() {
    return (
        <form action="/my-handling-form-page" method="post">
            <p>
                <label for="name">Nombre: </label>
                    <input type="text" id="name" name="user_name" />
                        </p>
                            <p>
                                <label for="mail">Email: </label>
                                <input type="email" id="mail" name="user_email" />
                            </p>
                        <p>
                    <label for="msg">Mensaje: </label>
                <textarea id="msg" name="user_message"></textarea>
            </p>
        </form>
    );

    const styles = {
        container: {
            maxWidth: '500px',
            margin: '0 auto',
        },
        card: {
            backgroundColor: '#1f2937',
            border: '1px solid #374151',
            borderRadius: '12px',
            padding: '24px',
            textAlign: 'left',
        },
        code: {
            backgroundColor: '#111827',
            padding: '6px 12px',
            borderRadius: '6px',
            color: '#38bdf8',
            fontSize: '1.1rem',
            display: 'inline-block',
        },
        btnPrimary: {
            backgroundColor: '#2563eb',
            color: '#fff',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '6px',
            cursor: 'pointer',
        },
        btnSecondary: {
            backgroundColor: '#4b5563',
            color: '#fff',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '6px',
            cursor: 'pointer',
        },
    };
}
