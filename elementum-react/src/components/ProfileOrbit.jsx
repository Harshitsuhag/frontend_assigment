import { motion } from "framer-motion";
import { heroProfiles } from "../data/content";

export default function ProfileOrbit() {
  return (
    <div className="profile-orbit">
      {heroProfiles.map((img, index) => (
        <motion.div
          className={`profile-bubble bubble-${index + 1}`}
          key={img}
          initial={{ opacity: 0, scale: 0.7, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.2 + index * 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{ y: -8, scale: 1.06 }}
        >
          <img src={img} alt={`Team member ${index + 1}`} />
        </motion.div>
      ))}
    </div>
  );
}