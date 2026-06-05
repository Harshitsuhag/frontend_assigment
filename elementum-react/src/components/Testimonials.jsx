import { motion } from "framer-motion";
import { testimonialPeople } from "../data/content";

export default function Testimonials() {
  return (
    <section className="testimonials section">
      <div className="container testimonials-wrap">
        <div className="testimonial-floating left-group">
          {testimonialPeople.slice(0, 3).map((img, index) => (
            <img key={img} src={img} alt={`Customer ${index + 1}`} className={`float-img left-${index + 1}`} />
          ))}
        </div>

        <motion.div
          className="testimonial-center"
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <h2 className="testimonial-title">
            <span className="hl-green">What</span> our customer
            <br />
            says <span className="underline-yellow">About Us</span>
          </h2>

          <div className="quote-card">
            <div className="quote-mark">“</div>
            <p>
              Elementum delivered the site within the timeline as they
              requested. In the end, the client found a 50% increase in traffic
              within days since its launch. They also had an impressive ability
              to use technologies that the company hadn’t used, which have also
              proved to be easy to use and reliable.
            </p>
            <div className="quote-end">”</div>
          </div>
        </motion.div>

        <div className="testimonial-floating right-group">
          {testimonialPeople.slice(3).map((img, index) => (
            <img key={img} src={img} alt={`Customer ${index + 4}`} className={`float-img right-${index + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}