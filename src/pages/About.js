
export default function About() {
  return (
    <div style={styles.container}>
      <h1>About Us</h1>
      <p>
        Welcome to our car selling website!  
        We provide a wide range of vehicles — from affordable hatchbacks to premium SUVs.
      </p>
      <p>
        Our goal is to make buying and selling cars simple, fast, and reliable.
      </p>
      <img src={"../images/WhatsApp Image 2025-09-18 at 1.53.49 PM.jpeg"} alt="About Us" style={styles.image} />
    </div>
  );
}

const styles = {
  container: {
    padding: "2rem",
    maxWidth: "800px",
    margin: "0 auto",
    lineHeight: "1.6",
  },
};