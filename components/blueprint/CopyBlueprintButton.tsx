"use client";

import * as React from "react";
import { Button } from "../ui/button";
import { Copy, Check } from "lucide-react";

interface CopyBlueprintButtonProps {
  text: string;
}

export function CopyBlueprintButton({ text }: CopyBlueprintButtonProps) {
  const [isCopied, setIsCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy clipboard payload: ", err);
    }
  };

  return (
    <Button
      variant="primary"
      size="md"
      onClick={handleCopy}
      className="gap-2 min-w-[170px]"
    >
      {isCopied ? (
        <>
          <Check className="w-4 h-4 text-green-400 stroke-[3px]" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="w-4 h-4" />
          Copy Blueprint
        </>
      )}
    </Button>
  );
}
