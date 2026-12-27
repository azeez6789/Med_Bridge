interface PrototypeNoticeProps {
  apiStatus: "checking" | "online" | "offline";
}

export default function PrototypeNotice({ apiStatus }: PrototypeNoticeProps) {
  return (
    <div className="prototype-note">
      <span className={`live-dot ${apiStatus === "offline" ? "offline" : ""}`} />
      <span>
        <b>Prototype workspace</b>
        <small>API {apiStatus} · synthetic data only</small>
      </span>
    </div>
  );
}
