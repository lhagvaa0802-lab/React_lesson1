import Image from "next/image";
import styles from "./page.module.css";
import { Ultra } from "next/font/google";

export default function Home() {
  return (
    <div>
      <ProfileCard />
    </div>
  );
}

const ProfileCard = () => {
  return (
    <div className={styles.container}>
      <img src="/Profile.svg" alt="" />
      <div className={styles.userInfo}>
        <div className={styles.userName}>
          <h1 className={styles.name}>Sophie Benett</h1>
          <img src="/Icon .svg" alt="" />
        </div>
        <p className={styles.userDes}>
          Product Designer who focuses on simplicity & usability.
        </p>
      </div>
      <div className={styles.userStat}>
        <div className={styles.stat}>
          <img className={styles.stat_img} src="/icon1.svg" alt="" />
          <p>312</p>
        </div>
        <div className={styles.stat}>
          <img className={styles.stat_img} src="/icon3.svg" alt="" />
          <p>48</p>
        </div>
        <button className={styles.btn}>Follow +</button>
      </div>
    </div>
  );
};
