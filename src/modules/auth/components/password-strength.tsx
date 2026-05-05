import { cn } from "@/lib/utils";
import { IconCircleDashed, IconCircleDashedCheck } from "@tabler/icons-react";
import { passwordSchema } from "../schema";
import { rules } from "@/constants";

type Props = {
  value: string;
  reTypeValue: string;
};

export const PasswordStrength = ({ value, reTypeValue }: Props) => {
  const result = passwordSchema.safeParse(value);

  const failedMessages = result.success
    ? []
    : result.error.issues.map((i) => i.message);

  const checks = [
    ...rules.map((rule) => ({
      id: rule.id,
      met: !failedMessages.includes(rule.label),
      text: rule.label,
    })),
    {
      id: "match",
      met: value.length > 0 && value === reTypeValue,
      text: "Passwords must match",
    },
  ];

  return (
    <div className="size-full p-2 flex flex-col items-start">
      <ul className="space-y-1.5" aria-label="Password requirements">
        {checks.map((req) => (
          <li key={req.id} className="flex items-center gap-2">
            {req.met ? (
              <IconCircleDashedCheck
                size={16}
                className="text-success"
                aria-hidden="true"
              />
            ) : (
              <IconCircleDashed
                size={16}
                className="text-muted-foreground/80"
                aria-hidden="true"
              />
            )}
            <span
              className={cn(
                req.met ? "text-success" : "text-muted-foreground",
                "text-xs",
              )}
            >
              {req.text}
              <span className="sr-only">
                {req.met ? " - Requirement met" : " - Requirement not met"}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
