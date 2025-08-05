/* 
    Para importar o css.module é preciso nomea-lo: (import (styles) from "./Header.module.css";)
    Ele é usado para que um elemento possa ser reutilizado sem a estilização global.
    O seu estilo é importado diretamente para o componente.
*/
import styles from '../modules/Header.module.css';
import igniteLogo from '../assets/ignite-logo.svg';

export function Header () {
    return (
        <header className={styles.headerContainer}>
            <img src={igniteLogo} alt="Logotipo do Ignite" />
        </header>
    );
}