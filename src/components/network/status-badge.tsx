import { CircleCheck, CircleDashed, CircleDot, CircleMinus, CircleUser } from "lucide-react";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { NETWORK_STATUSES, labelOf } from "@/content/taxonomy";

const meta: Record<string, { Icon: typeof CircleDot; tone: BadgeTone }> = {
  interested: { Icon: CircleDashed, tone: "muted" },
  registered: { Icon: CircleUser, tone: "default" },
  verified: { Icon: CircleCheck, tone: "warning" },
  active: { Icon: CircleDot, tone: "success" },
  inactive: { Icon: CircleMinus, tone: "muted" },
};

/** Status is always shown as an icon plus a text label, never by colour alone. */
export function StatusBadge({ status }: { status: string }) {
  const m = meta[status] ?? meta.interested;
  return (
    <Badge tone={m.tone}>
      <m.Icon aria-hidden="true" size={13} />
      {labelOf(NETWORK_STATUSES, status) ?? status}
    </Badge>
  );
}
