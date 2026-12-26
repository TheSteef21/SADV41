export const TODO_EN_UNO_STYLE = {
  palette: { gold: "#f5b942", sell: "#ff3d71" },
  guardrail: (pos) => {
    const d = Number(pos?.desviacion_pct ?? 0);
    const b = d > 20 || pos?.estado === "BLOCKED_REVIEW";
    return {
      compraHabilitada: !b,
      ventaHabilitada: true,
      nivel: b ? "CRITICO" : d > 10 ? "ALERTA" : "OK",
      motivo: b ? `Bloqueo por desvío ${d}%` : d > 10 ? `Desvío ${d}%` : "OK"
    };
  }
};
