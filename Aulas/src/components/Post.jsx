import { useState } from 'react';
import { format, formatDistanceToNow } from 'date-fns';
import ptBR from 'date-fns/locale/pt-BR';

import { Avatar } from './Avatar';
import { Comments } from './Comments';

import styles from '../modules/Post.module.css';

// Desestruturação (pra não repetir props toda hora)
// Uso ex.: <Avatar src={author.avatarUrl}
export function Post({ author, publishedAt, content }) {

    // Estado (useEstate) (variaveis que o componente monitora)
    // Retorna um array de 2 posições (uma variavél(comments) e uma função(setComments))
    // Essa função altera o valor da variável
    const [comments, setComments] = useState([
        'Post muito bacana, hein?!'
    ])

    // Tem o valor mais recente digitado dentro da textarea
    const [newCommentText, setNewCommentText] = useState('')

    const publishedDateFormatted = format(publishedAt, "d 'de' LLLL 'às' HH:mm'h'", {
        locale: ptBR,
    });

    const publishedDateRelativeToNow = formatDistanceToNow(publishedAt, {
        locale: ptBR,
        addSuffix: true
    });

    function handleCreateNewComment() {

        //...comments - copia todos os comentários q ja existem
        setComments([...comments, newCommentText])
        // Volta o valor da textarea para vazio
        setNewCommentText('');

        event.preventDefault()
    }

    function handleNewCommentChange() {
        event.target.setCustomValidity('');

        // Tem o valor digitado aramazenado
        setNewCommentText(event.target.value);
    }

    function handleNewCommentInvalid() {
        event.target.setCustomValidity('Esse campo é obrigatório!');
    }

    // Conceito de imutabilidade
    function deleteComment(commentToDelete) {
        /* 
        .filter vc busca no array a variavél que satisfaz sau condição
        ou seja, essa função vai retornar o array sem o comentário deletado
        os arrays diferentes da variável (commentToDelete)
        */
        const commentsWithoutDeletedOne = comments.filter(comment => {
            return comment !== commentToDelete;
        })

        setComments(commentsWithoutDeletedOne);
    }

    const isNewCommentEmpty = newCommentText.length === 0;

    return (
        <article className={styles.post}>
            <header>
                <div className={styles.author}>
                    <Avatar src={author.avatarUrl} />
                    <div className={styles.authorInfo}>
                        <strong>{author.name}</strong>
                        <span>{author.role}</span>
                    </div>
                </div>

                <time title={publishedDateFormatted} dateTime={publishedAt.toISOString()}>
                    {publishedDateRelativeToNow}
                </time>
            </header>

            <div className={styles.content}>
                {content.map(line => {
                    if (line.type === 'paragraph') {
                        return <p key={line.content}>{line.content}</p>;
                    } else if (line.type === 'link') {
                        return <p key={line.content}><a href="#">{line.content}</a></p>
                    }
                })}
            </div>

            <form onSubmit={handleCreateNewComment} className={styles.commentForm}>
                <strong>Deixe seu feedback</strong>

                <textarea 
                    name='comment'
                    placeholder='Deixe seu comentário:'
                    // textarea reflete a mudança do comentário
                    value={newCommentText}
                    onChange={handleNewCommentChange}
                    onInvalid={handleNewCommentInvalid}
                    required
                />
            
                <footer>
                    <button type="submit" disabled={isNewCommentEmpty}>
                        Publicar
                    </button>                
                </footer>
            </form>

            <div className={styles.commentList}>
                {/*
                Para cada comentário, uso (.map) para percorrer o array e depois (return <Comment />)  retornar um componente comentário 
                */}
                {comments.map(comment => {
                    return (
                        <Comments 
                            key={comment} 
                            content={comment}
                            onDeleteComment={deleteComment} 
                        />
                    )
                })}
            </div>
        </article>
    );
}