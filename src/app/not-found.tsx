import { ButtonLink } from "@/components/ui/button";
import { AlertIcon } from "@/components/ui/icons";
import { StateMessage } from "@/components/ui/state-message";

export default function NotFound() {
  return (
    <StateMessage
      icon={<AlertIcon className="size-6" />}
      title="Page not found"
      description="The page you're looking for doesn't exist."
      action={<ButtonLink href="/">Back to products</ButtonLink>}
    />
  );
}
