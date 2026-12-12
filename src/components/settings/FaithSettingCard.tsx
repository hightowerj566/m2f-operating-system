import { BookOpen } from "lucide-react";
import { Switch } from "@/components/ui/switch";

interface FaithSettingCardProps {
  enabled: boolean;
  pending?: boolean;
  onChange: (enabled: boolean) => void;
}

export function FaithSettingCard({ enabled, pending, onChange }: FaithSettingCardProps) {
  return (
    <div data-testid="faith-setting" className="bg-card border border-border rounded-xl p-4 mb-2">
      <div className="flex items-center gap-3">
        <BookOpen className="w-5 h-5 text-primary shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm text-foreground">Faith in my day</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Shows Today's Verse on Home and turns Read / Pray on or off.
          </p>
        </div>
        <Switch
          checked={enabled}
          disabled={pending}
          onCheckedChange={onChange}
          aria-label="Faith in my day"
        />
      </div>
    </div>
  );
}
