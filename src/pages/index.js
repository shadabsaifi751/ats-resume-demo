// pages/why-choose-us.js
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import card1 from "@/assets/card1.png";
import card2 from "@/assets/card2.png";
import card3 from "@/assets/card3.png";
import card4 from "@/assets/card4.png";
import sec from "@/assets/sec.png";
import styles from "@/styles/home.module.scss";
import useWindowSize from "@/hooks/useWindowSize";

export default function Home() {
  const { width, height } = useWindowSize();
  return (
    <>
      <Head>
        <title>Why Choose Us | ATS Resume</title>
        <meta
          name="description"
          content="Discover why a manually crafted resume beats AI and templates every time"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <section className={styles.hero}>
          <div className="container">
            <h1>Why Choose Us</h1>
            <div className={styles.breadcrumb}>
              Home{" "}
              <span>
                <svg
                  width="6"
                  height="10"
                  viewBox="0 0 6 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.05017 8.90001L4.95017 5.00001L1.05017 1.10001"
                    stroke="white"
                    stroke-width="1.3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </span>{" "}
              Why Choose Us
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className={styles.content}>
              <div className={styles.hero__content}>
                <h1 className={styles.hero__heading}>
                  Why a Manually Crafted Resume {width > 768 && <br />}
                  <span className={styles.talent_highlight}>Beats AI</span> and
                  Templates Every Time
                </h1>

                <h3 className={styles.feature_box__title}>
                  That&#39;s Where ATS RESUME Comes In.
                </h3>
                <p className={styles.para__text}>
                  In today’s hyper-competitive job market, using an AI tool or
                  downloading a generic template might seem like the easy fix.
                  But here’s the truth: AI doesn’t understand your career, your
                  achievements, or how hiring really works. And templates?
                  They’re built for speed—not strategy.
                </p>
              </div>
              <div className={styles.hero__image_container}>
                <Image
                  src={sec}
                  alt="Person holding a star next to laptop with ratings"
                  className={styles.hero__image}
                />
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className={styles.strategySection}>
              <h2>What You Need Is Strategy, Positioning, And Precision.</h2>
              <p>
                At ATS RESUME, Every Resume Is Crafted By A Seasoned HR
                Professional Who Understands
              </p>
              <div className={styles.cards}>
                <div className={styles.card}>
                  <div className={styles.card_img}>
                    <Image
                      src={card1}
                      alt="Man thinking with resume"
                      width={84.44}
                      height={141.07}
                      className={styles.main_img}
                    />
                  </div>
                  <h3>What Recruiters Actually Look For</h3>
                </div>
                <div className={styles.card}>
                  <div className={styles.card_img}>
                    <Image
                      src={card4}
                      alt="Man thinking with resume"
                      width={100.79}
                      height={131.97}
                      className={styles.main_img}
                    />
                  </div>
                  <h3>
                    How Hiring Managers Make Decisions in 6 Seconds Or Less
                  </h3>
                </div>
                <div className={styles.card}>
                  <div className={styles.card_img}>
                    <Image
                      src={card3}
                      alt="Man thinking with resume"
                      width={120.96}
                      height={120.96}
                      className={styles.main_img}
                    />
                  </div>
                  <h3>How ATS Software Reads And Ranks Resumes</h3>
                </div>
                <div className={styles.card}>
                  <div className={styles.card_img}>
                    <Image
                      src={card2}
                      alt="Man thinking with resume"
                      width={119.22}
                      height={139.06}
                      className={styles.main_img}
                    />
                  </div>
                  <h3>
                    How To Turn Your Experience Into Value-Driven Impact
                    Statements
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
