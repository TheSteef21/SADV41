import React, { useState } from "react";

const TOKEN_DATA = {
  title: "BABT #1325272",
  subtitle: "Binance Account Bound Token · StevenDior.BNB",
  tokenId: "1325272",
  contract: "0x2B09d47D550061f995A3b5C6F0Fd58005215D7c8",
  blockchain: "BNB Smart Chain",
  wallet: "0x4cbf2db3838341becb185892c3af576dc04e2498",
};

const CoinFace = ({ side }) => (
  <svg viewBox="0 0 400 400" className="w-full h-full">
    <defs>
      <linearGradient id={`gold-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F7E48E" />
        <stop offset="45%" stopColor="#E5BE52" />
        <stop offset="100%" stopColor="#C99B2E" />
      </linearGradient>
    </defs>
    <polygon
      points="122,12 278,12 388,122 388,278 278,388 122,388 12,278 12,122"
      fill={`url(#gold-${side})`}
      stroke="#FCEB9F"
      strokeWidth="5"
    />
    <polygon
      points="142,60 258,60 340,142 340,258 258,340 142,340 60,258 60,142"
      fill={`url(#gold-${side})`}
      stroke="#9E7621"
      strokeWidth="5"
    />
    <g fontFamily="Arial, sans-serif" fontWeight="800" fontSize="22" fill="#8C6518" textAnchor="middle">
      <text x="86" y="88" transform="rotate(-45 86 88)">BINANCE</text>
      <text x="314" y="88" transform="rotate(45 314 88)">ACCOUNT</text>
      <text x="314" y="314" transform="rotate(135 314 314)">BOUND</text>
      <text x="86" y="314" transform="rotate(-135 86 314)">TOKEN</text>
    </g>

    {side === "front" ? (
      <>
        <circle cx="200" cy="145" r="44" fill="#8C6518" />
        <path
          d="M126,265 C126,216 155,198 200,198 C245,198 274,216 274,265 C274,274 267,280 258,280 L142,280 C133,280 126,274 126,265 Z"
          fill="#8C6518"
        />
        <circle cx="268" cy="252" r="42" fill="#E5BE52" stroke="#9E7621" strokeWidth="3" />
        <circle cx="268" cy="252" r="32" fill="#8C6518" />
        <path
          d="M253,252 l11,11 l20,-22"
          stroke="#F7E48E"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ) : (
      <g fontFamily="Arial, sans-serif" fontWeight="900" fontSize="38" fill="#8C6518" textAnchor="middle">
        <text x="200" y="160">VERIFIED</text>
        <text x="200" y="212">BY</text>
        <text x="200" y="264">BINANCE</text>
      </g>
    )}
  </svg>
);

export default function BabtTokenCard() {
  const [side, setSide] = useState("front");
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = (key, value) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  return (
    <div style={{ background: "#181A20", color: "#EAECEF", maxWidth: 420, margin: "0 auto", padding: 20, borderRadius: 16, fontFamily: "sans-serif" }}>
      <h3 style={{ textAlign: "center", marginBottom: 16 }}>Detalles</h3>
      <div
        onClick={() => setSide(side === "front" ? "back" : "front")}
        style={{
          background: "radial-gradient(circle, #252932 0%, #14161B 100%)",
          borderRadius: 16,
          padding: 24,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          cursor: "pointer",
          border: "1px solid #2B3139",
        }}
      >
        <div style={{ width: 220, height: 220 }}>
          <CoinFace side={side} />
        </div>
        <span style={{ fontSize: 12, color: "#848E9C", marginTop: 10 }}>
          Toca la medalla para voltear ({side === "front" ? "Frontal" : "Trasera"})
        </span>
      </div>
      <h1 style={{ fontSize: 24, marginTop: 18 }}>{TOKEN_DATA.title}</h1>
      <p style={{ color: "#848E9C", fontSize: 14, marginBottom: 16 }}>{TOKEN_DATA.subtitle}</p>
      <div style={{ borderTop: "1px solid #2B3139", paddingTop: 12 }}>
        <p style={{ fontSize: 13, fontWeight: 600 }}>ID de token</p>
        <p style={{ fontSize: 12, color: "#848E9C", marginBottom: 12 }}>{TOKEN_DATA.tokenId}</p>
        <p style={{ fontSize: 13, fontWeight: 600 }}>Dirección de contrato</p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <code style={{ fontSize: 11, color: "#848E9C", wordBreak: "break-all" }}>{TOKEN_DATA.contract}</code>
          <button onClick={() => handleCopy("contract", TOKEN_DATA.contract)} style={{ marginLeft: 8, fontSize: 11 }}>
            {copiedKey === "contract" ? "Copiado" : "Copiar"}
          </button>
        </div>
        <p style={{ fontSize: 13, fontWeight: 600 }}>Blockchain</p>
        <p style={{ fontSize: 12, color: "#848E9C", marginBottom: 12 }}>{TOKEN_DATA.blockchain}</p>
        <p style={{ fontSize: 13, fontWeight: 600 }}>Dirección de la billetera</p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <code style={{ fontSize: 11, color: "#848E9C", wordBreak: "break-all" }}>{TOKEN_DATA.wallet}</code>
          <button onClick={() => handleCopy("wallet", TOKEN_DATA.wallet)} style={{ marginLeft: 8, fontSize: 11 }}>
            {copiedKey === "wallet" ? "Copiado" : "Copiar"}
          </button>
        </div>
      </div>
    </div>
  );
}
