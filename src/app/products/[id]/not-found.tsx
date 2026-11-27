import { ButtonLink } from "@/components/ui/button";
import { PackageIcon } from "@/components/ui/icons";
import { StateMessage } from "@/components/ui/state-message";

export default function ProductNotFound() {
  return (
    <StateMessage
      icon={<PackageIcon className="size-6" />}
      title="Product not found"
      description="This product doesn't exist or is no longer available. It may have been removed, or the link might be incorrect."
      action={<ButtonLink href="/">Browse all products</ButtonLink>}
    />
  );
}
