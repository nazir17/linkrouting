import styles from "./page.module.css"


const Page = () => {

    return (
        <div className={styles.container}>

      <div className={styles.first}>

        <div className={styles.leftdiv}>
          Box One
        </div>

        <div className={styles.middlediv}>
          Box Two
        </div>

        <div className={styles.rightdiv}>
          Box Three
        </div>

      </div>

      <div className={styles.middle}>

      <div className={styles.middleleft}>
        Box One
      </div>

      <div className={styles.middlesecond}>
        Box Two
      </div>

      <div className={styles.middleright}>
        Box Three
      </div>

      </div>

      <div className={styles.third}>

      <div className={styles.thirdleft}>
        Box One
      </div>

      <div className={styles.thirdmiddle}>
        Box Two
      </div>

      <div className={styles.thirdright}>Box Three</div>

      </div>
    </div>
    )

}

export default Page;