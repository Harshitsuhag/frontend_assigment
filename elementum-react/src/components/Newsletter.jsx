import { motion } from "framer-motion";

export default function Newsletter() {
  return (
    <section className="newsletter">
      <div className="container newsletter-wrap">
        <div className="newsletter-top">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>
              Subscribe to
              <br />
              our newsletter
            </h2>
            <p>To make your stay special and even more memorable</p>
            <button className="subscribe-btn">Subscribe Now</button>
          </motion.div>

          <div className="purple-shape" />
        </div>
      </div>
    </section>
  );
}