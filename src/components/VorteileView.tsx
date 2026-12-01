import { ReactNode, useState } from 'react';
import { Check, Gift, Plus } from 'lucide-react';
import { VORTEIL_OFFERS } from '../data/mockData';
import { formatEur } from '../utils/format';
import { GlassCard } from './GlassCard';

interface VorteileViewProps {
  totalBonusEur: number;
  onShowToast: (message: string) => void;
  /** The local cashback programme (Heimvorteil), rendered below the offers. */
  children: ReactNode;
}

/**
 * Rewards hub inspired by the S-Vorteilswelt: partner offers that can be
 * activated with one tap, plus the local Heimvorteil cashback.
 */
export function VorteileView({
  totalBonusEur,
  onShowToast,
  children,
}: VorteileViewProps) {
  const [activated, setActivated] = useState<Record<string, boolean>>({
    kino: true,
  });

  const activeCount = Object.values(activated).filter(Boolean).length;

  const toggleOffer = (id: string, partner: string) => {
    setActivated((prev) => {
      const next = !prev[id];
      onShowToast(
        next
          ? `Vorteil bei ${partner} aktiviert (Demo)`
          : `Vorteil bei ${partner} pausiert`
      );
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="space-y-4">
      <GlassCard className="p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-2">
          <Gift className="w-4 h-4 text-[#FF9F0A]" />
          <span className="text-[12px] font-medium text-[var(--label-2)]">
            Inspiriert von der S-Vorteilswelt
          </span>
        </div>
        <h1 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-white">
          Deine Vorteile an einem Ort
        </h1>
        <p className="text-[14px] text-[var(--label-2)] mt-1.5 leading-relaxed">
          Partner-Rabatte und lokaler Cashback, automatisch mit deiner Karte
          verknüpft. Kein Gutscheincode, kein Extra-Konto.
        </p>

        <div className="grid grid-cols-2 gap-2.5 mt-5">
          <div className="glass-inset p-3.5">
            <div className="text-[12px] text-[var(--label-2)]">
              Aktive Vorteile
            </div>
            <div className="text-[24px] font-bold text-white tabular-nums">
              {activeCount}
            </div>
          </div>
          <div className="glass-inset p-3.5">
            <div className="text-[12px] text-[var(--label-2)]">
              Bonus diesen Monat
            </div>
            <div className="text-[24px] font-bold text-[#34C759] tabular-nums">
              {formatEur(totalBonusEur)}
            </div>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="p-4 sm:p-6">
        <h2 className="text-[18px] font-semibold text-white mb-3">
          Partner-Angebote
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {VORTEIL_OFFERS.map((offer) => {
            const on = !!activated[offer.id];
            return (
              <div
                key={offer.id}
                className="glass-inset p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="text-[12px] text-[var(--label-2)]">
                    {offer.category}
                  </div>
                  <div className="text-[15px] font-semibold text-white mt-0.5">
                    {offer.partner}
                  </div>
                  <div className="text-[18px] font-bold text-[#34C759] mt-1">
                    {offer.benefit}
                  </div>
                  <div className="text-[12px] text-[var(--label-2)] mt-0.5">
                    {offer.detail}
                  </div>
                </div>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleOffer(offer.id, offer.partner)}
                  className={`min-h-[40px] px-4 glass-btn text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                    on ? 'glass-btn-active text-white' : 'text-[var(--label-2)]'
                  }`}
                >
                  {on ? (
                    <Check className="w-4 h-4 text-[#34C759]" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                  <span>{on ? 'Aktiviert' : 'Aktivieren'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </GlassCard>

      {children}
    </div>
  );
}
