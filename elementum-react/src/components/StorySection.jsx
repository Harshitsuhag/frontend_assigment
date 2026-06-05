import { motion } from "framer-motion";

export default function StorySection({
  title,
  description,
  image,
  reverse = false,
  shape = "triangle",
}) {
  return (
    <motion.section
      className={`story-section ${reverse ? "reverse" : ""}`}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="story-text">
        <h2 className="section-title">{title}</h2>
        <p>{description}</p>
        <a href="#read" className="read-more">
          Read more <span />
        </a>
      </div>

      <div className="story-visual">
        <div className={`shape shape-${shape}`} />
        <motion.div
          className="story-image-wrap"
          whileHover={{ rotate: -2, scale: 1.02 }}
          transition={{ duration: 0.4 }}
        >
          <img src={image} alt="" className="story-image" />
        </motion.div>
      </div>
    </motion.section>
  );
}