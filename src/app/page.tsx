import Header from "@/components/header";
import styles from "./page.module.css";
import MainContent from "@/components/mainContent";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.main}>
        <MainContent
          title="Hello World"
          content="Meep meep meep meep meep"
        />
      </main>
      <Footer />
    </div>
  );
}
