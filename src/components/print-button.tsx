'use client';

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-full border border-gold/30 bg-gold px-4 py-2 text-sm font-semibold text-navy shadow-[0_12px_32px_rgba(201,154,46,0.24)] transition hover:-translate-y-0.5 hover:bg-[#f0c96d]"
    >
      Gerar PDF
    </button>
  );
}
