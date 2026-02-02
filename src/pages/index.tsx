import Head from "next/head"
import { Geist, Geist_Mono } from "next/font/google"
import styles from "@/styles/Home.module.css"
import { FaHeadSideCough, FaRunning, FaHamburger, FaTransgenderAlt, FaClipboardList } from "react-icons/fa";
import { RiChatVoiceFill, RiParentFill, RiUserVoiceFill, RiVoiceprintFill } from "react-icons/ri";
import { useRef } from "react"
import { IoLanguage } from "react-icons/io5";
import { DivFadeIn } from "@/animate-on-visible"
import metadata from "@/site-metadata.json"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})


export default function Home() {
  const contentsRef = useRef(null)
  return (
    <>
      <Head>
        <title>Annika Wilson - Voice + Speech, PLLC</title>
        <meta name="description" content="Annika Wilson, MS, CCC-SLP. Voice therapy and speech therapy services. Serving telehealth patients in North Carolina and in-person visits in the Raleigh + Durham area." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="google-site-verification" content="4xUgWqIO9Jvu3TLpPeVBEQXlG0waZ3QEtZUO6PYWzQQ" />

        {/* Structured Data for Google */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(metadata) }}
        />
      </Head>
      <div
        className={`${styles.page} ${geistSans.variable} ${geistMono.variable}`}
      >
        <main ref={contentsRef} className={styles.main}>
          <div className={styles['title-bar']}>
            <div className={styles.name}>Annika Wilson</div>
            <div className={styles.company}>
              <span> Voice and Speech PLLC </span>
              {/* <img
                src="/pride-flag-71x40.png"
                alt="Pride Flag"
              /> */}
            </div>
          </div>
          <div className={`${styles['content-container']} ${styles['mission-container']}`}>
            <h1>Mission</h1>
            <div className={styles['mission-contents']}>
              <DivFadeIn options={{ root: contentsRef.current, threshold: 0.2 }} >
                <div className={styles['multi-paragraph']}>
                  <p>
                    Our mission is to foster meaningful human connection through compassionate, research-based speech therapy. We believe communication is central to how we express identity, build relationships, and move through the world with confidence.
                  </p>
                  <p>
                    We are dedicated to both voice rehabilitation and habilitation — helping individuals heal and restore their voices, while also promoting healthy voice practices that support long-term vocal well-being. Every person’s voice reflects who they are, and we are committed to providing individualized care that honors each patient’s uniqueness, goals, and lived experience.
                  </p>
                  <p>
                    Through collaborative evaluation, education, and therapy, we empower patients with practical tools to communicate effectively, express themselves authentically, and feel confident using their voice in work, relationships, and everyday life.
                  </p>
                </div>
              </DivFadeIn>
            </div>
          </div>
          <div className={`${styles['content-container']} ${styles['services-container']}`}>
            <DivFadeIn options={{ root: contentsRef.current, threshold: 0.2 }} >
              <h1>Evaluation + Treatment for</h1>
            </DivFadeIn>

            <div className={styles['services-cards-container']}>
              <DivFadeIn options={{ root: contentsRef.current, threshold: 0.2 }} >
                <div className={styles['services-card']}>
                  <RiVoiceprintFill />
                  <h2>Vocal Cord Edema</h2>
                </div>
              </DivFadeIn>


              <DivFadeIn options={{ root: contentsRef.current, threshold: 0.2 }} >
                <div className={styles['services-card']}>
                  <RiUserVoiceFill />
                  <h2>Vocal Cord Atrophy</h2>
                </div>
              </DivFadeIn>

              <DivFadeIn options={{ root: contentsRef.current, threshold: 0.2 }} >
                <div className={styles['services-card']}>
                  <RiChatVoiceFill />
                  <h2>Muscle Tension Dysphonia</h2>
                </div>
              </DivFadeIn>

              <DivFadeIn options={{ root: contentsRef.current, threshold: 0.2 }} >
                <div className={styles['services-card']}>
                  <FaRunning />
                  <h2>Exercise Induced Laryngal Obstruction</h2>
                  <h2>Vocal Cord Dysfunction</h2>
                </div>
              </DivFadeIn>

              <DivFadeIn options={{ root: contentsRef.current, threshold: 0.2 }} >
                <div className={styles['services-card']}>
                  <FaHeadSideCough />
                  <h2>Chronic Cough</h2>
                  <h2>Irritable Larynx</h2>
                </div>
              </DivFadeIn>

              <DivFadeIn options={{ root: contentsRef.current, threshold: 0.2 }} >
                <div className={styles['services-card']}>
                  <FaHamburger />
                  <h2>Muscle Tension Dysphagia</h2>
                </div>
              </DivFadeIn>

              <DivFadeIn options={{ root: contentsRef.current, threshold: 0.2 }} >
                <div className={styles['services-card']}>
                  <FaTransgenderAlt />
                  <h2>Gender Affirming Voice</h2>
                </div>
              </DivFadeIn>

              <DivFadeIn options={{ root: contentsRef.current, threshold: 0.2 }} >
                <div className={styles['services-card']}>
                  <RiParentFill />
                  <h2>Articulation Disorders</h2>
                </div>
              </DivFadeIn>

              <DivFadeIn options={{ root: contentsRef.current, threshold: 0.2 }} >
                <div className={styles['services-card']}>
                  <IoLanguage />
                  <h2>Accent Modification</h2>
                </div>
              </DivFadeIn>
            </div>

          </div>
          <div className={`${styles['content-container']} ${styles['about-me-container']}`}>
            <h1>About Me</h1>
            <div className={styles['about-me-contents']}>
              <DivFadeIn options={{ root: contentsRef.current, threshold: 0.2 }} >
                <img
                  src="/headshot.jpg"
                  alt="Headshot of Annika Wilson"
                />
              </DivFadeIn>
              <DivFadeIn options={{ root: contentsRef.current, threshold: 0.2 }} >
                <div className={styles['multi-paragraph']}>
                  <p>
                    Hi, I’m Annika Wilson (she/her), a licensed and certified Speech-Language Pathologist. I’m passionate about supporting patients as they build a voice that supports their work, life goals, and hobbies. I strive to create a space that feels safe, affirming, and collaborative — where you can explore and grow without pressure or judgment. Life is such a journey, and I’m honored when patients invite me to be part of theirs.
                  </p>
                  <p>
                    My therapeutic approach blends the breadth of my clinical expertise with a genuine desire to connect with the individuality that makes each person unique. Whether we’re working on voice, communication, or swallowing, I aim to make sessions practical, supportive, and tailored to your real life.
                  </p>
                  <p>
                    I believe communication is deeply personal. Your voice carries your identity, your story, and your presence in the world. It’s a privilege to help people strengthen that connection and feel more at home in a voice that feels reliable and authentic.
                  </p>
                  <p>
                    Outside of work, I love creating with my hands through woodworking and painting, practicing meditation and yoga, caring for my ever-growing collection of houseplants, and spending time in nature with my three dogs and my partner, Nathan.
                  </p>
                </div>
              </DivFadeIn>
            </div>
          </div>
          <table className={styles.credentials}>
            <tbody>
              <tr>
                <td>NPI</td>
                <td>1891306171</td>
              </tr>
              <tr>
                <td>ASHA</td>
                <td>14287724</td>
              </tr>
              <tr>
                <td>NC-BOE</td>
                <td>14380</td>
              </tr>
            </tbody>
          </table>
        </main >
        <footer className={styles.footer}>
          <address>
            Email
            <a
              href="mailto:annika.wilson@voiceslp.com"
            >
              annika.wilson@voiceslp.com
            </a>
          </address>
          <a className={styles["contact-button"]} href="https://annika-wilson.clientsecure.me/contact-widget">Access Client Portal</a>
        </footer>
      </div >
    </>
  )
}
