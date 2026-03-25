
import styles from './Keyboard.module.css'

const Keyboard = () => {
    return (
        <div className={styles.keyboard} >
            <button className={styles.button}>1</button>
            <button className={styles.button}>2</button>
            <button className={styles.button}>3</button>
            <button className={styles.button}>+</button>
            <button className={styles.button}>4</button>
            <button className={styles.button}>5</button>
            <button className={styles.button}>6</button>
            <button className={styles.button}>-</button>
            <button className={styles.button}>7</button>
            <button className={styles.button}>8</button>
            <button className={styles.button}>9</button>
            <button className={styles.button}>*</button>
            <button className={styles.button}>0</button>
            <button className={styles.button}>/</button>
            <button className={`${styles.soma} ${styles.button}`}>=</button>
        </div>
    )
}

export default Keyboard