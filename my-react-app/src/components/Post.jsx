import React, { useState } from 'react';

function Post({ title, author, content, children }) {
    const [likes, setLikes] = useState(0);
    const [mostrarComentarios, setMostrarComentarios] = useState(false);

    const handleLike = () => {
        setLikes(likes + 1);
    }

    return (
        <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '10px' }}>
            <h2>{title}</h2>
            <p>Autor: {author}</p>
            <p>{content}</p>

            <button onClick={handleLike}>
                Like ({likes})
            </button>

            {!mostrarComentarios ? (
                <button onClick={() => setMostrarComentarios(true)}>
                    Mostrar comentários
                </button>
            ) : (
                <button onClick={() => setMostrarComentarios(false)}>
                    Ocultar comentários
                </button>
            )}

            {mostrarComentarios && (
                <div>
                    <strong>Comentários:</strong>
                    {children}
                </div>
            )}
        </div>
    );
}

export default Post;