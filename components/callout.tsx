import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, CheckCircle2, Info, XCircle } from "lucide-react";

interface CalloutProps {
  type?: "info" | "warning" | "success" | "error";
  title?: string;
  children: React.ReactNode;
}

/**
 * Callout - demonstrates styled content blocks with shadcn Alert
 */
export function Callout({ type = "info", title, children }: CalloutProps) {
  const config = {
    info: {
      icon: Info,
      variant: "default" as const,
    },
    warning: {
      icon: AlertCircle,
      variant: "default" as const,
    },
    success: {
      icon: CheckCircle2,
      variant: "default" as const,
    },
    error: {
      icon: XCircle,
      variant: "destructive" as const,
    },
  };

  const { icon: Icon, variant } = config[type];

  return (
    <Alert variant={variant} className="my-6">
      <Icon className="h-4 w-4" />
      {title && <AlertTitle>{title}</AlertTitle>}
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  );
}
