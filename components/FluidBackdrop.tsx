"use client";

export default function FluidBackdrop() {
  return (
    <div className="fixed inset-0 z-[-1] bg-[#000000] overflow-hidden pointer-events-none">
      {/* Onde Bleue Électrique V3 en CSS Pur */}
      <div
        className="absolute rounded-full blur-[130px] opacity-30"
        style={{
          top: "-20%",
          left: "-20%",
          width: "140vw",
          height: "100vh",
          background: "radial-gradient(ellipse at center, #0055ff, #001133 40%, transparent 70%)",
          animation: "spin 30s linear infinite",
          transformOrigin: "55% 45%",
        }}
      />
      {/* Contre-courant Cyan */}
      <div
        className="absolute rounded-full blur-[120px] opacity-20"
        style={{
          bottom: "-20%",
          right: "-10%",
          width: "120vw",
          height: "90vh",
          background: "radial-gradient(ellipse at center, #00ccff, #002244 40%, transparent 70%)",
          animation: "spin 40s linear infinite reverse",
          transformOrigin: "40% 60%",
        }}
      />
    </div>
  );
}
