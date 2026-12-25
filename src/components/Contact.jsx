import { useState } from "react";

export default function Contact({site}) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("邮箱已复制");
    } catch {
      setStatus("请长按或选中邮箱地址复制");
    }
  }
  return (
    <div className="contact-sheet">
      <div className="card-mark" aria-hidden="true">
        <svg width="26" height="22" viewBox="0 0 26 22" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M1 16V2h16M5 18V6h16M9 10h16v10H9z" />
        </svg>
        FIELDNOTES <span>/</span> CONTACT
      </div>
      <div className="card-body">
        <div className="card-identity">
          <strong>{site.owner}</strong>
          <span>AI 应用开发 · 智能体开发</span>
          <small>{site.education}</small>
        </div>
        <a className="card-qr" href={site.website} target="_blank" rel="noreferrer">
          <img width="112" height="112" src="website-qr.svg" alt="个人网站二维码" />
          线上作品集 ↗
        </a>
        <div className="card-email">
          <a href={"mailto:" + site.email}>{site.email}</a>
          <button onClick={copy} aria-label="复制邮箱">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="7" y="7" width="11" height="11" rx="1.5"/>
              <path d="M4 13H2V2h11v2"/>
            </svg>
            <span role="status">{status || "复制邮箱"}</span>
          </button>
        </div>
      </div>
      <div className="card-links">
        <a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href={site.resume} download="梁子恒_AI_Agent应用开发工程师_2.6_QR2.pdf">下载简历 ↓</a>
      </div>
    </div>
  );
}
