import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/session";
import { LESSONS } from "@/lib/lessons-data";
import { PRODUCTS, formatCents } from "@/lib/products";
import { PASS_THRESHOLD, MAX_ATTEMPTS } from "@/lib/progress";
import { BrandLink, MegaNav, MenuButton, SkipLink } from "@/components/PrimaryNav";
import { personNode } from "@/lib/schema";
import { ids } from "@/lib/site";
import { CREATE_ACCOUNT, FOOTER_ITEMS, SIGN_IN } from "@/lib/nav";
import heroPhoto from "@/public/images/hero.jpg";
import { LandingMotion } from "./LandingMotion";
import styles from "./landing.module.css";

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://kingdomcultureacademy.com").replace(/\/$/, "");

const PAGE_TITLE = "Kingdom Culture Academy | Live the Culture of Heaven on Earth";
const PAGE_DESCRIPTION =
  "A ten-lesson Kingdom course that gives you the tools to live the culture of heaven on earth. Lessons, quizzes, badges and a certificate of completion.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

/** Scroll-reveal hook-up: `LandingMotion` flips `data-in` when the element enters the viewport. */
function rv(kind: "up" | "row" | "scale" | "words" | "line", delay = 0) {
  return { "data-reveal": kind, style: { "--d": delay } as CssVars };
}

/** Splits text into words that rise out of a mask, one after another. */
function Words({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span className={styles.word} style={{ "--i": start + i } as CssVars}>
            <span className={styles.wordInner}>{word}</span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

/** Words that light up one by one as the reader scrolls (driven by `LandingMotion`). */
function ScrubWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span data-w="">{word}</span>{" "}
        </Fragment>
      ))}
    </>
  );
}

/** "The Original Mandate: Colonizing Earth with Heaven" → ["The Original Mandate", "Colonizing Earth with Heaven"] */
function splitTitle(title: string): [string, string | null] {
  const i = title.indexOf(": ");
  if (i === -1) return [title, null];
  return [title.slice(0, i), title.slice(i + 2)];
}

/** Mirrors the "coming soon" courses on the member dashboard. */
const UPCOMING = [
  {
    title: "Kingdom Prayer & Intercession",
    body: "Learning to pray as a governing citizen, not a beggar.",
  },
  {
    title: "Marketplace Ministry",
    body: "Carrying kingdom culture into work, business, and industry.",
  },
  {
    title: "Family Discipleship",
    body: "Raising children who know their identity from day one.",
  },
];

const STEPS = [
  {
    title: "Read",
    body: "Each lesson opens with a word, sets out its objectives, then walks through the teaching in short, unhurried parts.",
  },
  {
    title: "Reflect",
    body: "Five questions per lesson, answered in your own words. Written for the heart before the head.",
  },
  {
    title: "Be tested",
    body: `Ten questions. ${PASS_THRESHOLD} correct to pass, ${MAX_ATTEMPTS} attempts before a short rest. Explanations follow every answer.`,
  },
  {
    title: "Receive the seal",
    body: "Pass the quiz and the lesson’s badge is yours. Finish all ten and your certificate is issued.",
  },
];

function buildJsonLd() {
  const org = `${APP_URL}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: "Kingdom Culture Academy",
        alternateName: "KCA",
        url: APP_URL,
        logo: `${APP_URL}/icon.svg`,
        founder: { "@id": ids.person },
      },
      personNode(),
      {
        "@type": "WebSite",
        "@id": `${APP_URL}/#website`,
        url: APP_URL,
        name: "Kingdom Culture Academy",
        inLanguage: "en",
        publisher: { "@id": org },
      },
      {
        "@type": "Course",
        "@id": `${APP_URL}/#course`,
        name: "The Kingdom Course",
        description: PAGE_DESCRIPTION,
        url: APP_URL,
        inLanguage: "en",
        provider: { "@id": org },
        educationalCredentialAwarded: "Certificate of completion",
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "online" },
        syllabusSections: LESSONS.map((lesson) => ({
          "@type": "Syllabus",
          name: lesson.title,
          position: lesson.num,
        })),
      },
    ],
  };
}

export default async function LandingPage() {
  const user = await getSessionUser();
  if (user) redirect("/dashboard");

  const quizTotal = LESSONS.reduce((n, l) => n + l.quiz.length, 0);
  const facts = [
    { label: "Lessons", value: LESSONS.length },
    { label: "Badges to earn", value: LESSONS.length },
    { label: "Quiz questions", value: quizTotal },
    { label: "Certificate", value: 1 },
  ];

  return (
    <div className={styles.page} data-landing="">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c") }}
      />
      <LandingMotion />
      <SkipLink />

      {/* ───────── Nav (fixed) ───────── */}
      <header className={styles.nav}>
        <BrandLink className={styles.wordmark} kcaHeight={40} />
        <MegaNav />
        <div className={styles.navActions}>
          <Link href={SIGN_IN.href} className={styles.navSignIn}>
            {SIGN_IN.label}
          </Link>
          <Link href={CREATE_ACCOUNT.href} className={styles.navSignUp}>
            {CREATE_ACCOUNT.label}
          </Link>
          <MenuButton />
        </div>
        <div className={styles.progress} aria-hidden="true" />
      </header>

      <main id="content">
        {/* ───────── Hero ───────── */}
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p
                className={`${styles.kicker} ${styles.intro}`}
                style={{ "--d": 0 } as CssVars}
              >
                The Kingdom Culture Academy
              </p>
              <h1 className={styles.headline}>
                <Words text="Learn the culture of heaven" />
                <em>
                  <Words text="to take dominion on earth." start={5} />
                </em>
              </h1>
              <p
                className={`${styles.lede} ${styles.intro}`}
                style={{ "--d": 1 } as CssVars}
              >
                Complete Jesus’ first command. Live as a citizen of the heavenly
                kingdom and be prepared as its ambassador, to influence the
                earth right where you are.
              </p>
              <p
                className={`${styles.heroVerse} ${styles.intro}`}
                style={{ "--d": 2 } as CssVars}
              >
                <q>Seek first the kingdom of God.</q>
                <cite>Matthew 6:33</cite>
              </p>
              <div
                className={`${styles.ctaRow} ${styles.intro}`}
                style={{ "--d": 3 } as CssVars}
              >
                <Link href="/login?mode=register" className={styles.ctaPrimary}>
                  Begin the journey
                  <span aria-hidden="true">→</span>
                </Link>
                <Link href="/login" className={styles.ctaGhost}>
                  I already have an account
                </Link>
              </div>
            </div>

            <figure className={styles.arch}>
              <Image
                src={heroPhoto}
                alt="A congregation with raised hands in worship"
                fill
                priority
                sizes="(min-width: 960px) 420px, 80vw"
                className={styles.archImage}
              />
              <div className={styles.archTint} />
              <figcaption className={styles.archCaption}>
                <span>Matthew 6:10</span>
                <q>
                  Your kingdom come, your will be done, on earth as it is in
                  heaven.
                </q>
              </figcaption>
            </figure>
          </div>

          <dl className={styles.facts}>
            {facts.map((fact, i) => (
              <div key={fact.label} {...rv("up", i)}>
                <dt>{fact.label}</dt>
                <dd data-count={fact.value}>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ───────── Premise ───────── */}
        <section className={styles.premise}>
          <p className={styles.premiseText} data-scrub="">
            <ScrubWords text="Every citizen is shaped by the culture they were raised in. This course gives you the culture of heaven:" />
            <em>
              <ScrubWords text="10 lessons teaching you God's precepts" />
            </em>
          </p>
        </section>

        {/* ───────── Scripture ───────── */}
        <section className={styles.scripture}>
          <span className={styles.scriptureRule} aria-hidden="true" />
          <blockquote className={styles.scriptureQuote} {...rv("words")}>
            <Words text="“Seek first the kingdom of God and his righteousness, and all these things will be added to you.”" />
          </blockquote>
          <p className={styles.scriptureRef} {...rv("up", 5)}>
            Matthew 6:33
          </p>
        </section>

        {/* ───────── Curriculum ───────── */}
        <section id="journey" className={styles.journey}>
          <div className={styles.journeyHead}>
            <p className={styles.eyebrow} {...rv("up")}>
              The Kingdom Course
            </p>
            <h2 className={styles.h2} {...rv("words", 1)}>
              <Words text="Ten lessons." />
              <br />
              <Words text="One formation." start={2} />
            </h2>
            <p className={styles.sectionLede} {...rv("up", 4)}>
              From the original mandate to the eternal kingdom, each lesson
              builds on the last and closes with a seal you earn.
            </p>
          </div>

          <ol className={styles.lessonList} {...rv("line")}>
            {LESSONS.map((lesson) => {
              const [main, sub] = splitTitle(lesson.title);
              return (
                <li
                  key={lesson.num}
                  className={styles.lessonRow}
                  {...rv("row")}
                >
                  <span className={styles.lessonNum}>
                    {String(lesson.num).padStart(2, "0")}
                  </span>
                  <div className={styles.lessonBody}>
                    <h3 className={styles.lessonTitle}>{main}</h3>
                    {sub ? <p className={styles.lessonSub}>{sub}</p> : null}
                  </div>
                  <span className={styles.lessonBadge}>{lesson.badge}</span>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ───────── Method ───────── */}
        <section id="method" className={styles.method}>
          <div className={styles.methodInner}>
            <div className={styles.methodHead}>
              <p
                className={`${styles.eyebrow} ${styles.eyebrowLight}`}
                {...rv("up")}
              >
                How it works
              </p>
              <h2
                className={`${styles.h2} ${styles.h2Light}`}
                {...rv("words", 1)}
              >
                <Words text="A rhythm you can keep." />
              </h2>
            </div>
            <ol className={styles.steps} {...rv("line")}>
              {STEPS.map((step, i) => (
                <li key={step.title} className={styles.step} {...rv("up", i)}>
                  <span className={styles.stepNum}>{i + 1}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepBody}>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── Beyond ───────── */}
        <section id="beyond" className={styles.beyond}>
          <div className={styles.beyondHead}>
            <p className={styles.eyebrow} {...rv("up")}>
              Beyond the course
            </p>
            <h2 className={styles.h2} {...rv("words", 1)}>
              <Words text="Carry it further." />
            </h2>
          </div>

          <div className={styles.beyondGrid}>
            <article className={styles.passport} {...rv("scale")}>
              <span
                className={`${styles.corner} ${styles.cornerTL}`}
                aria-hidden="true"
              />
              <span
                className={`${styles.corner} ${styles.cornerTR}`}
                aria-hidden="true"
              />
              <span
                className={`${styles.corner} ${styles.cornerBL}`}
                aria-hidden="true"
              />
              <span
                className={`${styles.corner} ${styles.cornerBR}`}
                aria-hidden="true"
              />
              <p className={styles.passportKicker}>Kingdom of Heaven</p>
              <h3 className={styles.passportTitle}>The Kingdom Passport</h3>
              <p className={styles.passportBody}>
                A citizenship and ambassadorial passport, issued in your name
                with your photograph, a document to keep as a mark of where you
                belong.
              </p>
              <span className={styles.passportNote}>Available to members</span>
            </article>

            <div className={styles.shelf}>
              {PRODUCTS.map((product, i) => (
                <article
                  key={product.id}
                  className={styles.book}
                  {...rv("up", i + 1)}
                >
                  {product.coverImage ? (
                    <div className={styles.cover}>
                      <Image
                        src={product.coverImage}
                        alt={`Cover of ${product.name}`}
                        fill
                        sizes="(min-width: 960px) 160px, 40vw"
                        className={styles.coverImage}
                      />
                    </div>
                  ) : null}
                  <div className={styles.bookText}>
                    <p className={styles.bookFormat}>{product.subtitle}</p>
                    <h3 className={styles.bookTitle}>{product.name}</h3>
                    <p className={styles.bookPrice}>
                      {formatCents(product.priceCents)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── More courses ───────── */}
        <section className={styles.academy}>
          <div className={styles.academyHead}>
            <p className={styles.eyebrow} {...rv("up")}>
              The Academy
            </p>
            <h2 className={styles.h2} {...rv("words", 1)}>
              <Words text="This is where it begins." />
            </h2>
            <p className={styles.sectionLede} {...rv("up", 4)}>
              The Kingdom Course is the foundation. More courses are on the way,
              each building on it.
            </p>
          </div>
          <ul className={styles.upcomingList} {...rv("line")}>
            {UPCOMING.map((course, i) => (
              <li
                key={course.title}
                className={styles.upcomingRow}
                {...rv("row", i * 0.5)}
              >
                <h3 className={styles.upcomingTitle}>{course.title}</h3>
                <p className={styles.upcomingBody}>{course.body}</p>
                <span className={styles.upcomingTag}>Coming soon</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ───────── Closing ───────── */}
        <section className={styles.closing}>
          <p className={styles.closingVerse} {...rv("words")}>
            <Words text="“Do not be conformed to this world, but be transformed by the renewal of your mind.”" />
          </p>
          <p className={styles.closingRef} {...rv("up", 4)}>
            Romans 12:2
          </p>
          <div className={styles.closingCta} {...rv("up", 5)}>
            <Link href="/login?mode=register" className={styles.ctaPrimary}>
              Create your account
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/login" className={styles.closingSignIn}>
              Sign in
            </Link>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div>
            <div className={styles.footerBrand}>Kingdom Culture Academy</div>
            <p className={styles.footerLine}>With David Dixon, The SingInspirationalist</p>
          </div>
          <nav aria-label="Footer">
            {FOOTER_ITEMS.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} Kingdom Culture Academy</span>
          <nav aria-label="Legal">
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
