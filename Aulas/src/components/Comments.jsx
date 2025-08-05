import { useState } from "react";

import { ThumbsUp, Trash } from 'phosphor-react';
import { Avatar } from './Avatar';

import styles from '../modules/Comments.module.css';

export function Comments({ content, onDeleteComment }) {

    const [likeCount, setLikeCount] = useState(0);

    // Função para deletar um comentário, ela é passada por (propriedade)
    function handleDeleteComment() {
        onDeleteComment(content);
    }

    // Função para aumentar o número de likes
    function handleLikeComment() {
        setLikeCount((state) => {
            return state + 1
        });
    }


    return (
        <div className={styles.comment}>
            <Avatar hasBorder={false} src="https://avatars.githubusercontent.com/u/111929396?v=4" />

            <div className={styles.commentBox}>
                <div className={styles.commentContent}>
                    <header>
                        <div className={styles.authorAndTime}>
                            <strong>Laila Maciel</strong>
                            <time>Publicado há 1h</time>
                        </div>

                        <button onClick={handleDeleteComment} title='Deletar comentário'>
                            <Trash size={24} />
                        </button>
                    </header>

                    <p>{content}</p>
                </div>

                <footer>
                    <button onClick={handleLikeComment}>
                        <ThumbsUp />
                        Aplaudir <span>{likeCount}</span>
                    </button>
                </footer>
            </div>
        </div>
    );
} 