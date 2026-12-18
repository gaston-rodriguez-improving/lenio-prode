"use client";

import React from "react";
import { Avatar } from "@demo/design-system";
import { ON_ERROR_IMAGE } from "@/config/settings";
import { compressImage } from "../../../utils/images";
import { EditIcon } from "../Icons";

interface UserImageProps {
  className?: string;
  image?: string | null | undefined;
  onClick?: () => void;
  small?: boolean;
  big?: boolean;
  alt?: string;
  editable?: boolean;
  onChange?: (image: string) => void;
}

export function UserImage(props: UserImageProps) {
  // The picked image is shown immediately, until a new `image` prop arrives.
  const [picked, setPicked] = React.useState<string | null>(null);
  React.useEffect(() => setPicked(null), [props.image]);

  const handleFileSelect = React.useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.addEventListener("load", (evt) => {
        compressImage(evt.target?.result as string).then((compressed) => {
          props.onChange?.(compressed);
          setPicked(compressed);
        });
      });
      reader.readAsDataURL(file);
    },
    [props.onChange]
  );

  return (
    <Avatar
      className={props.className}
      src={picked ?? props.image}
      alt={props.alt}
      size={props.small ? "small" : props.big ? "large" : "medium"}
      onClick={props.onClick}
      fallbackSrc={ON_ERROR_IMAGE}
      editable={props.editable}
      editIcon={<EditIcon />}
      onFileSelect={handleFileSelect}
    />
  );
}
