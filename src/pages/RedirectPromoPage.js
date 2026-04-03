import React, { useEffect, useState } from "react";
import { ConfigProvider } from "antd";

import { theme } from "../theme";
import PageShell from "../components/layout/pageshell";
import GTM from "../components/gtm/GTM";

export default function RedirectPromoPage() {
  const [secondsLeft, setSecondsLeft] = useState(4);

  useEffect(() => {
    const targetUrl = "http://midiapromo.com/zap/zapdaspromos";

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const leadEventTimeout = setTimeout(() => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "leads",
        page_name: "redirect_promocoes",
        destination: targetUrl,
      });
    }, 2000);

    const redirectTimeout = setTimeout(() => {
      window.location.href = targetUrl;
    }, 4000);

    return () => {
      clearInterval(interval);
      clearTimeout(leadEventTimeout);
      clearTimeout(redirectTimeout);
    };
  }, []);

  const styles = {
    page: {
      minHeight: "100vh",
      background:
        "radial-gradient(circle at top, rgba(170,255,0,0.12), transparent 30%), #050505",
      color: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      fontFamily: "Arial, sans-serif",
      position: "relative",
      overflow: "hidden",
    },
    glow: {
      position: "absolute",
      width: "420px",
      height: "420px",
      background: "rgba(183, 255, 50, 0.08)",
      filter: "blur(120px)",
      borderRadius: "50%",
      top: "-120px",
      left: "50%",
      transform: "translateX(-50%)",
      pointerEvents: "none",
    },
    card: {
      width: "100%",
      maxWidth: "760px",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(183, 255, 50, 0.18)",
      borderRadius: "24px",
      padding: "48px 32px",
      textAlign: "center",
      backdropFilter: "blur(8px)",
      boxShadow: "0 0 40px rgba(0,0,0,0.35)",
      zIndex: 2,
    },
    badge: {
      display: "inline-block",
      color: "#b7ff32",
      border: "1px solid rgba(183, 255, 50, 0.35)",
      padding: "8px 16px",
      borderRadius: "999px",
      fontSize: "14px",
      fontWeight: "700",
      marginBottom: "24px",
      letterSpacing: "0.5px",
    },
    title: {
      fontSize: "clamp(30px, 5vw, 56px)",
      lineHeight: "1.1",
      fontWeight: "900",
      margin: "0 0 20px 0",
      textTransform: "uppercase",
    },
    highlight: {
      color: "#b7ff32",
    },
    text: {
      fontSize: "clamp(16px, 2vw, 21px)",
      lineHeight: "1.6",
      color: "rgba(255,255,255,0.82)",
      maxWidth: "580px",
      margin: "0 auto 32px auto",
    },
    countdownBox: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      minWidth: "110px",
      height: "110px",
      borderRadius: "20px",
      background: "#b7ff32",
      color: "#111111",
      fontSize: "42px",
      fontWeight: "900",
      boxShadow: "0 10px 30px rgba(183,255,50,0.25)",
      marginBottom: "18px",
    },
    redirectText: {
      fontSize: "15px",
      color: "rgba(255,255,255,0.65)",
      letterSpacing: "0.3px",
    },
    progressWrap: {
      width: "100%",
      maxWidth: "340px",
      height: "10px",
      background: "rgba(255,255,255,0.08)",
      borderRadius: "999px",
      overflow: "hidden",
      margin: "24px auto 0",
    },
    progressBar: {
      height: "100%",
      width: `${((4 - secondsLeft) / 4) * 100}%`,
      background: "#b7ff32",
      transition: "width 1s linear",
      borderRadius: "999px",
    },
  };

  return (
    <ConfigProvider theme={theme}>
      <PageShell>
        <GTM gtmId="GTM-5K8G368M" />
        <div style={styles.page}>
          <div style={styles.glow} />

          <div style={styles.card}>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "30px",
              }}
            >
              <img
                src="/jean.png"
                alt="Black Club"
                style={{
                  maxWidth: "180px",
                  width: "100%",
                  height: "auto",
                  objectFit: "contain",
                }}
              />
            </div>

            <div style={styles.badge}>GRUPO DE PROMOÇÕES</div>

            <h1 style={styles.title}>
              Estamos te <span style={styles.highlight}>redirecionando</span>
              <br />
              para o nosso grupo de promoções
            </h1>

            <p style={styles.text}>
              Aguarde alguns segundos. Você será enviado automaticamente para o
              grupo com as melhores ofertas e novidades.
            </p>

            <div style={styles.countdownBox}>{secondsLeft}</div>

            <div style={styles.redirectText}>
              Redirecionamento automático em {secondsLeft} segundo
              {secondsLeft !== 1 ? "s" : ""}
            </div>

            <div style={styles.progressWrap}>
              <div style={styles.progressBar} />
            </div>
          </div>
        </div>
      </PageShell>
    </ConfigProvider>
  );
}