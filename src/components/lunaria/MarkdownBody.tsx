import { MessageResponse } from "@/components/ai-elements/message";
import { cn } from "@/lib/utils";

export function MarkdownBody({ children, className }: { children: string; className?: string }) {
  return <MessageResponse className={cn("lunaria-prose", className)}>{children}</MessageResponse>;
}
