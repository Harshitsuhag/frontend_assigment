import { motion } from "framer-motion";
import { services } from "../data/content";
import DecorativeLine from "./DecorativeLine";

export default function Services() {
  return (
    <section className="services section" id="services">
      <div className="container services-wrap">
        <div className="services-heading">
          <h2 className="display-title">
            What we <span className="hl-green">can</span>
            <br />
            <span className="underline-yellow">offer</span> you!
          </h2>
          <DecorativeLine className="services-line" />
        </div>

        <div className="service-list">
          {services.map((service, index) => (
            <motion.div
              className="service-row"
              key={service.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: index * 0.12 }}
            >
              <p className="service-small">{service.small}</p>
              <h3 className="service-title">{service.title}</h3>
              <button className="arrow-btn" aria-label={`Open ${service.title}`}>
                →
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}