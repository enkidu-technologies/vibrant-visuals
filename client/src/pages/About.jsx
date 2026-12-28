import {
  ArrowRight,
  BookOpen,
  Film,
  Mic2,
  Newspaper,
  Radio,
  Sparkles,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const formats = [
  { icon: Newspaper, label: "Newspapers & magazines" },
  { icon: Mic2, label: "Podcasts" },
  { icon: Film, label: "Audio-visual content & films" },
  { icon: Radio, label: "Television programs" },
  { icon: BookOpen, label: "Digital media" },
  { icon: Users, label: "Socially relevant initiatives" },
];

const team = [
  {
    image: "/team/panakaj-keshan.webp",
    name: "श्री पंकज केशान",
    designation: "सी. ई. ओ.",
    bio: "पंकज केशान अपनी बहुमुखी प्रतिभा और उत्कृष्टता के लिए जाने जाते हैं। उन्होंने वित्तीय पुनर्गठन, अनुपालन प्रबंधन और जोखिम मूल्यांकन में महत्वपूर्ण योगदान दिया है। वे कई प्रतिष्ठित पत्र-पत्रिकाओं से जुड़े रहे हैं और व्यावसायिक विश्लेषण पर उनके गहन शोध प्रकाशित हुए हैं। लेखन में उनकी विशेषता पारंपरिक शैली को नवीन दृष्टिकोण से प्रस्तुत करना है।",
  },
  {
    image: "/team/satya-sindhu.webp",
    name: "श्री सत्य सिंधु",
    designation: "संपादक",
    bio: "सत्य सिंधु पिछले तीन दशकों से पत्रकारिता से जुड़े हैं और वे प्रतिष्ठित दैनिक हिंदुस्तान समेत कई समाचार पत्रों में अपनी सेवाएं दे चुके हैं। उन्होंने शिक्षा, रोजगार, परवरिश, पर्यटन, साहित्य और संस्कृति पर विस्तृत लेखन किया है। तमाम बड़े पत्र-पत्रिकाओं में उनके आलेख प्रकाशित हुए हैं। उनकी लेखन शैली में शोधपरक दृष्टिकोण और विषयों की गहरी समझ देखने को मिलती है।",
  },
  {
    image: "/team/nidhi-bhandare.webp",
    name: "डॉ. निधि एम. भंडारे",
    designation: "एसोसिएट एडिटर (इंग्लिश)",
    bio: "डॉ. निधि मिथिल भंडारे पिछले 25+ सालों से करियर कोच, शिक्षाविद, लेखिका, अनुवादक, संपादक और पॉडकास्टर हैं। वह माइंडलैंसर की निदेशक और आइकॉनिक पैरेंट्स पत्रिका की एसोसिएट एडिटर हैं। करियर मार्गदर्शन, व्यक्तिगत विकास और परामर्श में अपनी विशेषज्ञता के माध्यम से वह विभिन्न क्षेत्रों में सफलता के लिए प्रेरित करती हैं।",
  },
];

const milestones = [
  [
    "9 April 2023",
    "Vibrant Visuals Media Pvt. Ltd. was founded to develop socially useful media initiatives across print, digital and audio-visual formats.",
  ],
  [
    "June 2024",
    "Our dedicated parenting magazine journey began under the title Iconic Parents.",
  ],
  ["July 2024", "The first issue, Iconic Parents - July 2024, was published."],
  [
    "October 2025",
    "The initial phase of the publication under the Iconic Parents title concluded.",
  ],
  [
    "November 2025",
    "Parenting Insight launched, opening a new chapter with a renewed identity and vision.",
  ],
];

export default function About() {
  return (
    <div>
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            About the Company
          </span>
          <div className="mt-5 grid items-end gap-8 lg:grid-cols-2">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-heading sm:text-5xl">
              Media with purpose.
              <span className="block text-primary">
                Stories that serve society.
              </span>
            </h1>
            <p className="max-w-xl text-base leading-8 text-body sm:text-lg lg:justify-self-end">
              Vibrant Visuals Media Private Limited is a media company founded
              on 9 April 2023 to create and publish socially useful content
              across multiple formats.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-[2rem] bg-primary p-8 text-white sm:p-10">
            <Sparkles size={30} />
            <h2 className="mt-8 text-3xl font-bold">Our purpose</h2>
            <p className="mt-5 max-w-2xl leading-8 text-white/75">
              We believe media can play a meaningful role in informing,
              educating and connecting society. Our interests span newspapers,
              magazines, podcasts, audio-visual content, television programs,
              films, digital media and other socially relevant initiatives.
            </p>
            <p className="mt-5 leading-8 text-white/75">
              <strong className="text-white">Parenting Insight</strong> is a
              brand of Vibrant Visuals Media Pvt. Ltd.
            </p>
          </article>
          <div className="grid gap-3 sm:grid-cols-2">
            {formats.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-border bg-white p-5"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={20} />
                </span>
                <span className="text-sm font-semibold text-heading">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="pointer-events-none absolute -right-32 top-20 size-96 rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-20 size-96 rounded-full bg-secondary/30 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          {/* Section Heading */}
          <div className="mb-16 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <Sparkles size={14} />
              Our Story
            </span>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-heading sm:text-5xl">
              Our Journey,
              <span className="block text-primary">Our Milestones.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-body">
              Every milestone represents a step forward in our commitment to
              meaningful media, knowledge and socially relevant storytelling.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Central timeline line */}
            <div className="absolute bottom-10 left-[19px] top-5 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent sm:left-1/2 sm:-translate-x-1/2" />

            <div className="space-y-12 sm:space-y-16">
              {milestones.map(([date, detail], index) => (
                <div
                  key={date}
                  className={`relative grid grid-cols-[40px_1fr] gap-5 sm:grid-cols-[1fr_64px_1fr] sm:gap-0 ${
                    index % 2 === 0 ? "" : ""
                  }`}
                >
                  {/* Left content */}
                  <div
                    className={`hidden sm:block ${
                      index % 2 === 0
                        ? "col-start-1 row-start-1 pr-10 text-right"
                        : "col-start-3 row-start-1 pl-10 text-left"
                    }`}
                  >
                    <article className="group rounded-3xl border border-border bg-background p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl">
                      <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary">
                        Milestone {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3 className="mt-3 text-xl font-bold text-heading">
                        {date}
                      </h3>

                      <p className="mt-4 text-sm leading-7 text-body">
                        {detail}
                      </p>
                    </article>
                  </div>

                  {/* Timeline dot */}
                  <div className="relative col-start-1 row-start-1 flex justify-center sm:col-start-2">
                    <div className="z-10 flex size-10 items-center justify-center rounded-full border-4 border-white bg-primary text-xs font-bold text-white shadow-lg shadow-primary/20 sm:size-12">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  </div>

                  {/* Right content / mobile content */}
                  <div
                    className={`col-start-2 row-start-1 sm:col-auto ${
                      index % 2 === 0 ? "sm:col-start-3 sm:pl-10" : "sm:hidden"
                    }`}
                  >
                    <article className="rounded-3xl border border-border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl sm:hidden">
                      <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary">
                        Milestone {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3 className="mt-3 text-lg font-bold text-heading">
                        {date}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-body">
                        {detail}
                      </p>
                    </article>

                    {index % 2 === 0 && (
                      <div className="hidden sm:block">
                        <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-primary">
                          <span className="size-2 rounded-full bg-primary" />A
                          new beginning
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Closing footer */}
          <div className="mt-20 rounded-3xl bg-primary p-8 text-center text-white sm:p-12">
            <Sparkles className="mx-auto mb-4" size={28} />

            <h3 className="text-2xl font-bold sm:text-3xl">
              The Journey Continues...
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75">
              With every new chapter, we continue working towards creating
              meaningful stories and a positive impact on society.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              The People Behind Our Vision
            </span>

            <h2 className="mt-4 text-3xl font-bold text-heading sm:text-4xl">
              Meet Our <span className="text-primary">Team</span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-body">
              Our team brings together experience, knowledge and creativity to
              create meaningful media and impactful stories for society.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <article
                key={member.name}
                className="group overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="aspect-[4/4.2] overflow-hidden bg-secondary">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-7">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {member.designation}
                  </span>

                  <h3 className="mt-3 text-xl font-bold text-heading">
                    {member.name}
                  </h3>

                  <div className="my-4 h-1 w-12 rounded-full bg-primary" />

                  <p className="text-sm leading-7 text-body">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              A New Chapter
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-heading sm:text-4xl">
              From Iconic Parents to{" "}
              <span className="text-primary">Parenting Insight</span>
            </h2>
            <p className="mt-6 leading-8 text-body">
              The transition represents the evolution of our publication. The
              new identity reflects a broader vision-not only parenting as a
              responsibility, but also the knowledge, understanding and
              perspectives that help parents navigate the journey. Parenting
              Insight is committed to being a continuing source of useful
              knowledge for parents and families.
            </p>
          </div>
          <div className="grid grid-cols-2 items-center gap-4">
            <img
              src="/iconic-parents.webp"
              alt="Iconic Parents magazine"
              className="w-full rounded-2xl shadow-xl"
            />
            <img
              src="/parenting-insight.png"
              alt="Parenting Insight magazine"
              className="w-full rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 rounded-[2rem] bg-secondary p-6 text-heading sm:grid-cols-2 sm:p-10">
          <div>
            <h2 className="text-2xl font-bold">Our Format</h2>
            <p className="mt-3 leading-7">
              Each issue is designed to be accessible in the format and language
              that best suits readers.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["~52", "Pages"],
              ["Hindi + English", "Bilingual"],
              ["Monthly", "Publication"],
              ["Print + Digital", "Available in"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="min-w-0 rounded-2xl bg-white/70 p-3 sm:p-4"
              >
                <p className="break-words text-sm font-bold sm:text-base">
                  {value}
                </p>
                <p className="mt-1 text-xs opacity-70">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[2rem] bg-primary px-6 py-10 text-white sm:flex-row sm:items-center sm:px-12 sm:py-12">
          <div className="min-w-0">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Meet our Directors
            </h2>
            <p className="mt-3 break-words leading-7 text-white/75">
              Pankaj Kumar Keshan (FCA) · Satya Sindhu (Journalist)
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-bold text-primary"
          >
            Contact Us <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
