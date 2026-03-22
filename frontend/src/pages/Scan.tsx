import QRScanner from "../components/QRScanner";

const Scan = () => {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Scan Product QR</h2>
      <p style={styles.text}>
        Point your camera at the product QR code
      </p>

      <div style={styles.scannerBox}>
        <QRScanner />
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    padding: "20px",
    textAlign: "center" as const,
    background: "#f7f7f7"
  },
  heading: {
    fontSize: "24px",
    marginBottom: "8px"
  },
  text: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "16px"
  },
  scannerBox: {
    maxWidth: "320px",
    margin: "0 auto",
    padding: "10px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  }
};

export default Scan;
