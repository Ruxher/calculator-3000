
import styles from './Screen.module.css'

const Screen = ({ math, updateOperator, setReset, reset, setOperator, valueOnScreen, setValueOnScreen }) => {

    const handleChange = (event) => {
        const inputValue = event.target.value
        const filtered = inputValue.replace(/[^0-9.]/g, "");
        setValueOnScreen(filtered)
    }
    // seletor de operadores
    const handleKey = (event) => {
        if (event.key === '+') {
            updateOperator('+')
        }
        if (event.key === '-') {
            updateOperator('-')
        }
        if (event.key === '/') {
            updateOperator('/')
        }
        if (event.key === '*') {
            updateOperator('*')
        }
        if (event.key === '=') {
            math()
        }
    }

    return (
        <div className={styles.screen}>
            <input
                onKeyDown={handleKey}
                onChange={handleChange}
                value={valueOnScreen}
                type="text"
            />
        </div>
    )
}

export default Screen
