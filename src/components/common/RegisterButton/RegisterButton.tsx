import { SocialButton } from "@demo/design-system";
import { GoogleIcon, MicrosoftIcon } from "../Icons";

interface RegisterButtonProps {
  icon: "Google" | "Microsoft";
  onClick?: () => void;
}

const icons = {
  Google: GoogleIcon,
  Microsoft: MicrosoftIcon,
} as const;

const iconColors: Record<RegisterButtonProps["icon"], string> = {
  Google: "#3c4043",
  Microsoft: "#5e5e5e",
};

export function RegisterButton(props: RegisterButtonProps) {
  const Icon = icons[props.icon];

  return (
    <SocialButton
      size="small"
      icon={<Icon />}
      iconColor={iconColors[props.icon]}
      onClick={props.onClick}
    >
      Sign in with {props.icon}
    </SocialButton>
  );
}
