import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { cn } from "cn";

/** 二维码固定使用深色码点、白色底；反色码点会降低识别率，深色主题下同样保持深码点 */
export function QrCode({ value, size = 132, className = "" }: { value: string; size?: number; className?: string }) {
  const [dataUrl, setDataUrl] = useState("");

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(value, {
      width: size * 2,
      margin: 1,
      errorCorrectionLevel: "M",
      color: { dark: "#18181b", light: "#ffffff" },
    })
      .then((url) => {
        if (!cancelled) setDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setDataUrl("");
      });
    return () => {
      cancelled = true;
    };
  }, [value, size]);

  return (
    <div className={cn("rounded-md bg-white p-1.5 shadow-sm ring-1 ring-black/5", className)}>
      {dataUrl ? (
        <img src={dataUrl} alt="扫码打开共享桌面" width={size} height={size} className="block" />
      ) : (
        <div style={{ width: size, height: size }} className="animate-pulse rounded-sm bg-zinc-200" />
      )}
    </div>
  );
}
