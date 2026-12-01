import { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Copy,
  LineChart,
  PiggyBank,
  Wallet,
} from 'lucide-react';
import {
  ACCOUNT_TRANSACTIONS,
  SAMPLE_HOLDINGS,
  SAMPLE_IBAN,
} from '../data/mockData';
import { FinanzenSection, TransferRecord } from '../types';
import { formatEur } from '../utils/format';
import { GlassCard } from './GlassCard';

interface FinanzenViewProps {
  section: FinanzenSection;
  onChangeSection: (section: FinanzenSection) => void;
  balanceEur: number;
  transfers: TransferRecord[];
  monthlyBonusEur: number;
  onOpenTransfer: () => void;
  onShowToast: (message: string) => void;
}

/**
 * Banking hub: account with sample transactions ("Konto") and an
 * investing area inspired by S-Neo ("Anlegen"). Sample data only.
 */
export function FinanzenView({
  section,
  onChangeSection,
  balanceEur,
  transfers,
  monthlyBonusEur,
  onOpenTransfer,
  onShowToast,
}: FinanzenViewProps) {
  return (
    <div className="space-y-5">
      <div
        role="tablist"
        aria-label="Finanzen Bereiche"
        className="flex items-center gap-2"
      >
        {(
          [
            ['konto', 'Konto', Wallet],
            ['anlegen', 'Anlegen', LineChart],
          ] as [FinanzenSection, string, typeof Wallet][]
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={section === id}
            onClick={() => onChangeSection(id)}
            className={`min-h-[42px] px-5 glass-btn text-[14px] font-semibold inline-flex items-center gap-2 cursor-pointer ${
              section === id
                ? 'glass-btn-active !bg-white/[0.2] !border-white/[0.34] text-white'
                : 'text-[var(--label-2)]'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {section === 'konto' ? (
        <KontoSection
          balanceEur={balanceEur}
          transfers={transfers}
          onOpenTransfer={onOpenTransfer}
          onShowToast={onShowToast}
        />
      ) : (
        <AnlegenSection
          monthlyBonusEur={monthlyBonusEur}
          onShowToast={onShowToast}
        />
      )}
    </div>
  );
}

function KontoSection({
  balanceEur,
  transfers,
  onOpenTransfer,
  onShowToast,
}: {
  balanceEur: number;
  transfers: TransferRecord[];
  onOpenTransfer: () => void;
  onShowToast: (message: string) => void;
}) {
  // Transfers made in this session appear on top of the static sample list.
  const rows = [
    ...transfers.map((t) => ({
      id: t.id,
      counterparty: t.recipient,
      purpose: `${t.reference || 'Überweisung'} · ${t.channelLabel}`,
      amountEur: -t.amountEur,
      dateLabel: t.dateLabel,
    })),
    ...ACCOUNT_TRANSACTIONS,
  ];

  return (
    <>
      <GlassCard className="p-5 sm:p-6 overflow-hidden">
        <span className="slash-watermark" aria-hidden="true" />
        <div className="text-[13px] font-medium text-[var(--label-2)]">
          Girokonto · Mia Lindner (Beispiel)
        </div>
        <div className="text-[40px] sm:text-[52px] font-bold tracking-[-0.04em] leading-none text-white tabular-nums mt-2">
          {formatEur(balanceEur)}
        </div>
        <button
          type="button"
          onClick={() => onShowToast('Beispiel-IBAN kopiert (Demo)')}
          className="mt-3 inline-flex items-center gap-2 text-[13px] text-[var(--label-2)] hover:text-white tabular-nums cursor-pointer"
        >
          <span>{SAMPLE_IBAN}</span>
          <Copy className="w-3.5 h-3.5" />
        </button>

        <div className="grid grid-cols-2 gap-2.5 mt-5 pt-5 border-t border-white/[0.10]">
          <button
            type="button"
            onClick={onOpenTransfer}
            className="min-h-[48px] glass-btn glass-btn-primary text-[14px] font-semibold flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowUpRight className="w-4 h-4" />
            <span>Überweisen</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onShowToast('Kontoauszug November als PDF erstellt (Demo)')
            }
            className="min-h-[48px] glass-btn text-[14px] font-semibold flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Kontoauszug</span>
          </button>
        </div>
      </GlassCard>

      <GlassCard className="p-4 sm:p-6">
        <h2 className="text-[18px] font-semibold text-white mb-3">Umsätze</h2>
        <div className="divide-y divide-white/[0.08]">
          {rows.map((tx) => {
            const incoming = tx.amountEur > 0;
            return (
              <div
                key={tx.id}
                className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-full glass-inset flex items-center justify-center shrink-0 ${
                      incoming ? 'text-[#34C759]' : 'text-white'
                    }`}
                  >
                    {incoming ? (
                      <ArrowDownLeft className="w-4 h-4" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-white truncate">
                      {tx.counterparty}
                    </div>
                    <div className="text-[12px] text-[var(--label-2)] truncate">
                      {tx.dateLabel} · {tx.purpose}
                    </div>
                  </div>
                </div>
                <span
                  className={`text-[14px] font-semibold tabular-nums shrink-0 ${
                    incoming ? 'text-[#34C759]' : 'text-white'
                  }`}
                >
                  {incoming ? '+' : ''}
                  {formatEur(tx.amountEur)}
                </span>
              </div>
            );
          })}
        </div>
      </GlassCard>
    </>
  );
}

function AnlegenSection({
  monthlyBonusEur,
  onShowToast,
}: {
  monthlyBonusEur: number;
  onShowToast: (message: string) => void;
}) {
  const [sparplanRate, setSparplanRate] = useState<number>(25);
  const [autoAddBonus, setAutoAddBonus] = useState<boolean>(true);

  const depotValue = SAMPLE_HOLDINGS.reduce((s, h) => s + h.valueEur, 0);
  const effectiveMonthly = sparplanRate + (autoAddBonus ? monthlyBonusEur : 0);
  const annualPaidIn = effectiveMonthly * 12;

  return (
    <>
      <GlassCard className="p-5 sm:p-6 overflow-hidden">
        <span className="slash-watermark" aria-hidden="true" />
        <div className="text-[13px] font-medium text-[var(--label-2)]">
          Depot · inspiriert von S-Neo (Beispiel)
        </div>
        <div className="text-[40px] sm:text-[52px] font-bold tracking-[-0.04em] leading-none text-white tabular-nums mt-2">
          {formatEur(depotValue)}
        </div>
        <p className="text-[13px] text-[var(--label-2)] mt-2">
          Digitale Geldanlage in wenigen Schritten. Alle Produkte und Werte sind
          erfunden.
        </p>

        <div className="mt-5 pt-4 border-t border-white/[0.10] divide-y divide-white/[0.08]">
          {SAMPLE_HOLDINGS.map((h) => (
            <div
              key={h.id}
              className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="text-[14px] font-semibold text-white truncate">
                  {h.name}
                </div>
                <div className="text-[12px] text-[var(--label-2)] truncate">
                  {h.kind}
                  {h.monthlyEur > 0
                    ? ` · Sparplan ${formatEur(h.monthlyEur)}/Monat`
                    : ''}
                </div>
              </div>
              <span className="text-[14px] font-semibold text-white tabular-nums shrink-0">
                {formatEur(h.valueEur)}
              </span>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="text-[12px] font-medium text-[var(--label-2)]">
              Neuer Sparplan
            </span>
            <h2 className="text-[18px] font-semibold text-white mt-0.5">
              Investieren ab 1 €
            </h2>
          </div>
          <span className="text-[22px] font-bold text-white tabular-nums">
            {formatEur(sparplanRate)}
            <span className="text-[13px] font-normal text-[var(--label-2)]">
              {' '}
              / Monat
            </span>
          </span>
        </div>

        <div className="mt-4">
          <label htmlFor="sparplan-slider" className="sr-only">
            Monatlicher Sparbetrag
          </label>
          <input
            id="sparplan-slider"
            type="range"
            min={1}
            max={200}
            step={1}
            value={sparplanRate}
            onChange={(e) => setSparplanRate(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-[12px] text-[var(--label-2)] mt-1.5 tabular-nums">
            <span>1 €</span>
            <span>100 €</span>
            <span>200 €</span>
          </div>
        </div>

        <label className="mt-4 flex items-center justify-between gap-3 p-3.5 glass-inset cursor-pointer min-h-[52px]">
          <div>
            <div className="text-[14px] font-medium text-white">
              Bonus aus der S-Vorteilswelt dazulegen
            </div>
            <div className="text-[12px] text-[var(--label-2)] tabular-nums">
              Aktuell +{formatEur(monthlyBonusEur)} Heimvorteil (Beispiel)
            </div>
          </div>
          <input
            type="checkbox"
            checked={autoAddBonus}
            onChange={(e) => setAutoAddBonus(e.target.checked)}
            className="w-5 h-5 accent-[#34C759] rounded cursor-pointer shrink-0"
          />
        </label>

        <div className="mt-4 pt-4 border-t border-white/[0.10] flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[14px] text-[var(--label-2)]">
            Einzahlung pro Jahr (ohne Renditeprognose)
          </span>
          <span className="text-[20px] font-bold text-[#34C759] tabular-nums">
            {formatEur(annualPaidIn)}
          </span>
        </div>
        <p className="text-[12px] text-[var(--label-2)] mt-1">
          Reine Summe deiner eigenen Einzahlungen. Keine Anlageberatung und
          keine Renditezusage.
        </p>

        <button
          type="button"
          onClick={() =>
            onShowToast(
              `Sparplan über ${formatEur(sparplanRate)} / Monat angelegt (Demo)`
            )
          }
          className="mt-4 w-full min-h-[48px] glass-btn glass-btn-primary text-[15px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <PiggyBank className="w-4 h-4" />
          <span>Sparplan starten (Demo)</span>
        </button>
      </GlassCard>
    </>
  );
}
