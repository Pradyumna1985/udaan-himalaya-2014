import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { cn } from "@/lib/utils";

const ToggleGroup = ToggleGroupPrimitive.Root;
const ToggleGroupItem = ({ className, ...props }: ToggleGroupPrimitive.ToggleGroupItemProps) => (
  <ToggleGroupPrimitive.Item className={cn("inline-flex h-9 shrink-0 items-center justify-center rounded-full border border-transparent px-3 text-xs font-medium text-muted-foreground transition hover:bg-foreground/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=on]:border-foreground/15 data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-sm", className)} {...props} />
);

export { ToggleGroup, ToggleGroupItem };
