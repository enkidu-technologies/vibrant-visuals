import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Heart,
  Lightbulb,
  Megaphone,
  Sparkles,
  Target,
  Users,
  CheckCircle2,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const publications = [
  {
    number: "01",
    title: "Iconic Parents",
    image: "/iconic-parents.webp",
    subtitle: "Celebrating the journey of parenthood",
    description:
      "Thoughtful stories, expert perspectives and inspiring content that celebrate the beautiful journey of raising the next generation.",
    color: "bg-primary",
    light: "bg-primary/5",
    icon: Heart,
    tag: "Parenting & Lifestyle",
  },
  {
    number: "02",
    title: "Parenting Insight",
    image: "/parenting-insight.png",
    subtitle: "Knowledge that nurtures tomorrow",
    description:
      "Explore practical guidance, meaningful insights and expert knowledge to help parents make informed decisions.",
    color: "bg-secondary",
    light: "bg-secondary/10",
    icon: BookOpen,
    tag: "Knowledge & Education",
  },
];

const features = [
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description:
      "Fresh ideas and thoughtful storytelling that bring meaningful concepts to life.",
  },
  {
    icon: Target,
    title: "Purpose Driven",
    description:
      "Every project is guided by a clear purpose and a commitment to creating value.",
  },
  {
    icon: Users,
    title: "Audience Focused",
    description:
      "We create experiences that connect with people and build lasting relationships.",
  },
  {
    icon: Sparkles,
    title: "Quality First",
    description:
      "Attention to detail and quality in every story, publication and experience.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#F8F9FC] px-4 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-20">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute right-0 top-0 size-[500px] rounded-full border border-primary/10" />
          <div className="absolute right-12 top-12 size-[400px] rounded-full border border-primary/10" />
          <div className="absolute bottom-0 left-0 size-80 rounded-full border border-secondary/10" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.12 } },
            }}
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-3 py-2 text-[10px] font-semibold tracking-wide text-primary shadow-sm backdrop-blur-xl sm:px-4 sm:text-xs">
                <span className="size-2 rounded-full bg-secondary" />
                VIBRANT VISUALS MEDIA PRIVATE LIMITED
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="mt-8 max-w-2xl text-[clamp(2.15rem,9vw,3rem)] font-bold leading-[1.13] tracking-tight text-heading sm:text-5xl lg:text-[4.2rem]"
            >
              Creating Stories.
              <span className="mt-2 block text-primary">
                Inspiring Perspectives.
              </span>
              <span className="mt-2 block">Shaping Tomorrow.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-xl text-base leading-8 text-body sm:text-lg"
            >
              We bring ideas, creativity and meaningful storytelling together to
              create content that informs, inspires and makes a lasting impact.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-col items-stretch gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:gap-4">
              <Link
                to="/about"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-5 py-4 text-center text-sm font-semibold text-white shadow-lg shadow-primary/15 transition-all hover:-translate-y-1 hover:shadow-xl sm:px-6"
              >
                Discover Our Story
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="#publications"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-border bg-white/70 px-5 py-4 text-center text-sm font-semibold text-heading backdrop-blur-xl transition-all hover:border-primary/30 hover:text-primary sm:px-6"
              >
                Explore Publications
                <ArrowRight size={17} />
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-border pt-7"
            >
              {[
                "Creative Excellence",
                "Meaningful Content",
                "Lasting Impact",
              ].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-2 text-xs font-semibold text-body sm:text-sm"
                >
                  <CheckCircle2 size={16} className="shrink-0 text-secondary" />
                  {item}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Editorial visual */}
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-xl"
          >
            {/* Main glass card */}
            <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/65 p-4 shadow-[0_25px_80px_rgba(32,33,59,0.10)] backdrop-blur-2xl sm:p-6">
              <div className="flex items-center justify-between px-1">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
                    Our Creative Universe
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-heading">
                    Stories With Purpose.
                  </h2>
                </div>
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/5 text-primary">
                  <Sparkles size={22} />
                </span>
              </div>

              {/* Magazine showcase */}
              <div className="relative mt-5 overflow-hidden rounded-2xl border border-border/60 bg-[#F0F1F6] p-5 sm:p-7">
                <div className="absolute right-0 top-0 size-52 rounded-full border border-primary/10" />
                <div className="absolute -bottom-20 -left-10 size-56 rounded-full border border-secondary/10" />

                <div className="relative flex min-h-[290px] items-center justify-center gap-3 sm:min-h-[340px] sm:gap-5">
                  <motion.div
                    animate={{ y: [0, -8, 0], rotate: [-5, -3, -5] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative z-10 w-[47%] max-w-[190px] overflow-hidden rounded-xl bg-white p-2.5 shadow-2xl shadow-primary/10 sm:p-3"
                  >
                    <img
                      src="/iconic-parents.webp"
                      alt="Iconic Parents Magazine"
                      className="aspect-[3/4] w-full rounded-lg object-cover"
                    />
                    <div className="px-1 pb-1 pt-3">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-primary">
                        Lifestyle & Parenting
                      </p>
                      <h3 className="mt-1 text-sm font-bold leading-tight text-heading sm:text-base">
                        Iconic Parents
                      </h3>
                    </div>
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 9, 0], rotate: [5, 7, 5] }}
                    transition={{
                      duration: 5.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative z-10 mt-12 w-[47%] max-w-[190px] overflow-hidden rounded-xl bg-white p-2.5 shadow-2xl shadow-secondary/10 sm:p-3"
                  >
                    <img
                      src="/parenting-insight.png"
                      alt="Parenting Insight Magazine"
                      className="aspect-[3/4] w-full rounded-lg object-cover"
                    />
                    <div className="px-1 pb-1 pt-3">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-secondary">
                        Knowledge & Education
                      </p>
                      <h3 className="mt-1 text-sm font-bold leading-tight text-heading sm:text-base">
                        Parenting Insight
                      </h3>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Bottom information */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white bg-white/60 p-4 backdrop-blur-xl">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <BookOpen size={18} />
                  </span>
                  <p className="mt-3 text-sm font-bold text-heading">
                    Knowledge
                  </p>
                  <p className="mt-1 text-xs text-body">Ideas that empower.</p>
                </div>

                <div className="rounded-xl border border-white bg-white/60 p-4 backdrop-blur-xl">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                    <Heart size={18} />
                  </span>
                  <p className="mt-3 text-sm font-bold text-heading">
                    Creativity
                  </p>
                  <p className="mt-1 text-xs text-body">
                    Stories that connect.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating glass badge */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-2 top-24 z-20 hidden items-center gap-3 rounded-xl border border-white/80 bg-white/80 p-3 shadow-xl backdrop-blur-2xl sm:flex sm:-right-5"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-accent/20 text-heading">
                <Lightbulb size={19} />
              </span>
              <div>
                <p className="text-xs font-bold text-heading">
                  Ideas Into Impact
                </p>
                <p className="mt-1 text-[10px] text-body">
                  Creativity with purpose
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Intro strip */}
      <section className="px-5 py-8 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 rounded-3xl bg-primary px-7 py-9 text-white shadow-xl shadow-primary/15 sm:grid-cols-3 sm:px-10">
          {[
            ["Creativity", "Ideas that make a difference"],
            ["Knowledge", "Insights that empower"],
            ["Connection", "Stories that bring people together"],
          ].map(([title, description], index) => (
            <div
              key={title}
              className={`flex items-start gap-4 ${
                index !== 0 ? "sm:border-l sm:border-white/15 sm:pl-8" : ""
              }`}
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                {index === 0 ? (
                  <Lightbulb size={21} />
                ) : index === 1 ? (
                  <BookOpen size={21} />
                ) : (
                  <Users size={21} />
                )}
              </span>
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm text-white/65">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          >
            <motion.span
              variants={fadeUp}
              className="text-xs font-bold uppercase tracking-[0.2em] text-secondary"
            >
              Who We Are
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="mt-4 text-3xl font-bold leading-tight tracking-tight text-heading sm:text-4xl"
            >
              Creating Value Through
              <span className="text-primary"> Ideas & Innovation.</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-8 text-body"
            >
              Vibrant Visuals Media Pvt. Ltd. is driven by the belief that
              meaningful content has the power to inform, inspire and create
              positive change.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="mt-4 text-base leading-8 text-body"
            >
              Through our publications and creative approach, we aim to bring
              valuable perspectives, knowledge and engaging experiences to our
              audience.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary transition-all hover:gap-4"
              >
                More About Us <ArrowRight size={17} />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -right-4 -top-4 size-32 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative grid grid-cols-2 gap-4">
              <div className="flex min-h-64 flex-col justify-between rounded-3xl bg-primary p-6 text-white shadow-xl shadow-primary/15">
                <Sparkles size={28} />
                <div>
                  <p className="text-3xl font-bold">Ideas</p>
                  <p className="mt-2 text-sm leading-6 text-white/65">
                    Turning inspiration into meaningful stories.
                  </p>
                </div>
              </div>
              <div className="mt-12 flex min-h-64 flex-col justify-between rounded-3xl bg-secondary p-6 text-white shadow-xl shadow-secondary/15">
                <Heart size={28} />
                <div>
                  <p className="text-3xl font-bold">Impact</p>
                  <p className="mt-2 text-sm leading-6 text-white/75">
                    Creating experiences that matter.
                  </p>
                </div>
              </div>
              <div className="col-span-2 flex items-center justify-between gap-4 rounded-3xl border border-border bg-white/70 p-6 shadow-lg shadow-primary/5 backdrop-blur-xl">
                <div>
                  <p className="text-lg font-bold text-heading">
                    Knowledge meets creativity.
                  </p>
                  <p className="mt-1 text-sm text-body">
                    A thoughtful approach to meaningful communication.
                  </p>
                </div>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent/20 text-heading">
                  <Lightbulb size={23} />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Publications */}
      <section
        id="publications"
        className="scroll-mt-28 bg-white px-5 py-24 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Our Publications
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Stories Worth <span className="text-primary">Exploring.</span>
            </h2>
            <p className="mt-5 leading-8 text-body">
              Discover our publications, created to share knowledge,
              perspectives and meaningful stories with our readers.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            {publications.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group overflow-hidden rounded-3xl border border-border bg-background transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10"
              >
                <div
                  className={`relative flex min-h-64 items-center justify-center overflow-hidden ${item.light}`}
                >
                  <img
                    src={item.image}
                    alt={`${item.title} magazine cover`}
                    className="relative h-56 w-44 rounded-lg object-cover shadow-2xl transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2"
                  />
                  <span className="absolute right-6 top-6 rounded-full border border-white/80 bg-white/70 px-3 py-1.5 text-[10px] font-semibold text-heading backdrop-blur-xl">
                    {item.tag}
                  </span>
                </div>

                <div className="p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-primary">
                      {item.number} / PUBLICATION
                    </span>
                    <item.icon size={21} className="text-body" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-heading">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-body">
                    {item.description}
                  </p>
                  {item.title === "Parenting Insight" ? (
                    <a
                      href="https://parentinginsight.in/"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition-all hover:gap-4"
                    >
                      Know More <ArrowUpRight size={17} />
                    </a>
                  ) : (
                    <Link
                      to="/about"
                      className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition-all hover:gap-4"
                    >
                      Know More <ArrowUpRight size={17} />
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              What Drives Us
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Our Approach Makes
              <span className="text-primary"> The Difference.</span>
            </h2>
            <p className="mt-5 leading-8 text-body">
              We combine creativity, thoughtful planning and audience
              understanding to deliver experiences with purpose.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-2xl border border-white bg-white/65 p-7 shadow-[0_8px_35px_rgba(32,33,59,0.04)] backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-primary/15 hover:shadow-xl hover:shadow-primary/5"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <feature.icon size={23} />
                </span>
                <h3 className="mt-6 text-lg font-bold text-heading">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-body">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24 sm:px-8 sm:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-primary px-7 py-16 text-center text-white shadow-2xl shadow-primary/20 sm:px-16 sm:py-20">
          <div className="pointer-events-none absolute -left-24 -top-32 size-80 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -right-20 size-96 rounded-full bg-secondary/30 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white/90 backdrop-blur-xl">
              <Megaphone size={15} /> Let's Create Something Meaningful
            </span>
            <h2 className="mt-7 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Have an Idea?
              <span className="mt-2 block text-accent">
                Let's Bring It to Life.
              </span>
            </h2>
            <p className="mt-6 text-sm leading-7 text-white/70 sm:text-base">
              Have a question, an idea or an opportunity to collaborate? We'd
              love to hear from you.
            </p>
            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-primary shadow-xl transition-all hover:-translate-y-1 hover:bg-accent hover:text-heading"
            >
              Get in Touch <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
