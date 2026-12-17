import { useState } from "react";
import { Check, Link } from "lucide-react";

function CopyLinkButton({ url }) {
  const [isCopied, setIsCopied] = useState(false);

  async function copyLink() {
    await navigator.clipboard.writeText(url);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 1500);
  }

  return (
    <button type="button" className="copy-link-button" onClick={copyLink} aria-label="คัดลอกลิงก์">
      {isCopied ? <Check /> : <Link />}
    </button>
  );
}

export default CopyLinkButton;