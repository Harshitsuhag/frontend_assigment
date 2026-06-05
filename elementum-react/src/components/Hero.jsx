import { motion } from "framer-motion";
import ProfileOrbit from "./ProfileOrbit";
import DecorativeLine from "./DecorativeLine";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-wrap">
        <DecorativeLine className="hero-line-left" />
        <motion.div
          className="hero-content"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.h1 className="hero-title" variants={item}>
            The <span className="underline-yellow">thinkers</span> and
            <br />
            doers were <span className="hl-pink">changing</span>
            <br />
            the <span className="hl-green">status</span> Quo with
          </motion.h1>

          <motion.p className="hero-text" variants={item}>
            We are a team of strategists, designers communicators, researchers.
            Together, we believe that progress only happens when you refuse to
            play things safe.
          </motion.p>

          <motion.div variants={item}>
            <ProfileOrbit />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}