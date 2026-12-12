import { BookOpen, Check } from "lucide-react";

interface TodaysVerseCardProps {
  reference: string;
  text: string;
  action: string;
  read: boolean;
  pending?: boolean;
  onRead: () => void;
}

export function TodaysVerseCard({ reference, text, action, read, pending, onRead }: TodaysVerseCardProps) {
  return (
    <section
      data-testid="todays-verse-card"
      className="rounded-2xl border border-border bg-card/60 backdrop-blur p-5"
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <BookOpen className="w-3.5 h-3.5 text-primary shrink-0" />
          <p className="text-[10px] font-bold tracking-[0.24em] uppercase text-primary">Today's Verse</p>
        </div>
        <span className="text-[10px] font-bold tracking-widest uppercase text-muted-foreground shrink-0">WEB</span>
      </div>
      <p className="text-sm text-foreground leading-relaxed">{text}</p>
      <p className="text-xs font-semibold text-muted-foreground mt-2">{reference}</p>
      <p className="text-sm text-foreground leading-snug mt-3 pt-3 border-t border-border">{action}</p>
      <button
        type="button"
        onClick={onRead}
        disabled={read || pending}
        aria-pressed={read}
        className="mt-4 h-10 px-4 rounded-xl bg-primary text-primary-foreground font-black text-sm inline-flex items-center gap-1.5 disabled:opacity-70"
      >
        {read && <Check className="w-4 h-4" strokeWidth={3} />}
        Read
      </button>
    </section>
  );
}
