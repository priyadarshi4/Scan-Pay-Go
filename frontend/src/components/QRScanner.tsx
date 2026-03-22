import { Html5QrcodeScanner } from "html5-qrcode";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const QRScanner = () => {
  const navigate = useNavigate();
  const hasScanned = useRef(false); // 🔑 KEY PART

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      {
        fps: 10,
        qrbox: { width: 250, height: 250 },
      },
      false
    );

    scanner.render(
      (decodedText) => {
        if (hasScanned.current) return; // 🚫 prevent re-scan

        hasScanned.current = true; // ✅ lock scanning
        scanner.clear().catch(() => {});

        // slight delay for smoother UX
        setTimeout(() => {
          navigate(`/product/${decodedText}`);
        }, 300);
      },
      () => {}
    );

    return () => {
      scanner.clear().catch(() => {});
    };
  }, [navigate]);

  return <div id="qr-reader" />;
};

export default QRScanner;
