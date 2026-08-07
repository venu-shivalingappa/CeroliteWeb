import * as Icons from "lucide-react";
import { Package, LucideProps } from "lucide-react";

export default function CategoryIcon({ name, ...props }: { name: string } & LucideProps) {
  const IconComponent = (Icons as unknown as Record<string, React.ComponentType<LucideProps>>)[name] ?? Package;
  return <IconComponent {...props} />;
}
