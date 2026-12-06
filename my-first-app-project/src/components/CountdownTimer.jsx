import { useEffect, useState } from "react"
import formatTime from "../utils/formatTime.js"
import styles from "../styles/style.module.css";

export default function CountdownTimer() {
    const [timer, setTimer] = useState(30 * 60)

    useEffect(()=>{
        if(timer <= 0) return
        const expiredTime = setInterval(() => {
            setTimer(prev => prev -1);
        }, 1000);
        return ()=>clearInterval(expiredTime)
    },[timer])

    return (
        <div className={styles.container}>
            <h1>تخفیف های امروز</h1>
            {
                timer > 0 ? <h2>زمان باقیمانده : <span>{formatTime(timer)}</span></h2> : <h2 className={styles.expired}>زمان شما به پایان رسیده</h2>
            }
            <button disabled={timer <= 0}>خرید کن</button>
            
        </div>

    )
}