import {Timeline} from "@/app/sections/Timeline/Timeline";
import styles from './page.module.css';
import {Presentation} from "@/app/sections/Presentation/Presentation";
import {Freelances} from "@/app/sections/Freelances/Freelances";
import {Projects} from "@/app/sections/Projects/Projects";
import {Contact} from "@/app/sections/Contact/Contact";
import {NavBar} from "@/app/sections/NavBar/NavBar";

export default function Home() {
    return (
        <div>
            <NavBar />
            <main className={styles.container}>
                <div className={styles.content}>
                    <Presentation />
                    <Timeline />
                    <Freelances />
                    {/*<Projects />*/}
                    <Contact />
                </div>
            </main>
        </div>
    )
}
