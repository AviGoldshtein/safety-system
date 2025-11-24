// import Header from "../components/Header/Header"
// import Navbar from "../components/Navbar/Navbar"
// import Sidebar from "../components/Sidebar/Sidebar"
// import Footer from "../components/Footer/Footer"
// import styles from './LayoutMain.module.css'

// export default function LayoutMain({ children }){
//     return(
//         <div className={styles.LayoutContainer}>
//             <Header />  
//             <Navbar />
//             <main className={styles.main}>
//                 {children}
//             </main>
//             <Footer />
//         </div>
//     )
// }


import Header from "../components/Header/Header"
import Sidebar from "../components/Sidebar/Sidebar"
import Footer from "../components/Footer/Footer"
import styles from './LayoutMain.module.css'

export default function LayoutMain({ children }) {
    return (
        <div className={styles.layoutContainer}>
            <Header />

            <div className={styles.contentWrapper}>
                <Sidebar />
                <main className={styles.main}>
                    {children}
                </main>
            </div>

            <Footer />
        </div>
    );
}
