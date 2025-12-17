import { motion } from "framer-motion";

export default function Card({ link, image, title }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <motion.img src={image} alt={title} />
      <h3>{title}</h3>
    </motion.a>
  );
}