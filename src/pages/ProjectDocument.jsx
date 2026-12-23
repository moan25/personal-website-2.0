import { useEffect, useRef, useState } from "react";
import { asset } from "../lib/content.js";
import { MediaTile } from "../components/Media.jsx";
export default function ProjectDocument({
  project: p,
  saved,
  onSave,
  onExport,
  onMedia,
  onNext,
}) {
  const [tab, setTab] = useState("overview"),
    doc = useRef(null);
  useEffect(() => {
    setTab("overview");
    doc.current?.scrollTo({ top: 0 });
  }, [p.slug]);
  const tabs = [
    ["overview", "项目与职责"],
    ["system", "系统设计"],
    ["evidence", "成果与验证"],
  ];
  return (
    <article className="document" ref={doc}>
      <p className="eyebrow">
        FILE {p.code || p.slug.toUpperCase()} / {p.category}
      </p>
      <h1 tabIndex={-1}>{p.title}</h1>
      <p className="document-en">{p.englishTitle}</p>
      {p.play && (
        <section className="game-launch" aria-label="游戏试玩">
          <a className="solid" href={asset(p.play)} target="_blank" rel="noopener noreferrer">
            在线试玩 <span>↗</span>
          </a>
          <button className="text-button" onClick={() => onMedia(p.media, 0)}>▷ 看实机演示</button>
          <small>电脑键盘操作 · A / D 移动，空格跳跃，J 连击，E 招架。手机可观看录像。</small>
        </section>
      )}
      <div className="project-meta">
        <div>
          <span className="eyebrow">ROLE / 个人职责</span>
          <strong>{p.role}</strong>
        </div>
        <div>
          <span className="eyebrow">STATUS / 当前状态</span>
          <strong>{p.status}</strong>
        </div>
        <div>
          <span className="eyebrow">PERIOD / 项目时间</span>
          <strong>{p.period}</strong>
        </div>
        <div>
          <span className="eyebrow">{p.play ? "DEMO / 试玩内容" : "RECOGNITION / 团队成果"}</span>
          <strong>{p.achievement}</strong>
        </div>
      </div>
      <div
        className="tabs"
        role="tablist"
        aria-label="项目内容"
        onKeyDown={(e) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key))
            return;
          e.preventDefault();
          const i = tabs.findIndex((t) => t[0] === tab),
            next =
              e.key === "Home"
                ? 0
                : e.key === "End"
                  ? 2
                  : (i + (e.key === "ArrowRight" ? 1 : 2)) % 3;
          setTab(tabs[next][0]);
          e.currentTarget.querySelectorAll("button")[next].focus();
        }}
      >
        {tabs.map(([key, label], i) => (
          <button
            key={key}
            role="tab"
            id={`tab-${key}`}
            aria-controls={`panel-${key}`}
            aria-selected={tab === key}
            tabIndex={tab === key ? 0 : -1}
            onClick={() => setTab(key)}
          >
            <small>0{i + 1}</small>
            {label}
          </button>
        ))}
      </div>
      <section
        className="tab-content"
        key={`${p.slug}-${tab}`}
        role="tabpanel"
        id={`panel-${tab}`}
        aria-labelledby={`tab-${tab}`}
        tabIndex={0}
      >
        {tab === "overview" ? (
          <>
            <p className="document-summary">{p.subtitle}</p>
            <h2>{p.backgroundTitle || "项目背景"}</h2>
            {p.background.split("\n\n").map((text, i) => (
              <p className={p.backgroundTitle ? "story-paragraph" : undefined} key={i}>{text}</p>
            ))}
            <h2>我负责的工作</h2>
            <div className="feature-list">
              {p.contributions.map((f) => (
                <section key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </section>
              ))}
            </div>
            <h2>完成的成果</h2>
            <ul className="highlights">
              {p.results.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {p.teamIntro && (
              <details className="team-intro">
                <summary>团队项目完整介绍</summary>
                <p>{p.teamIntro}</p>
              </details>
            )}
          </>
        ) : tab === "system" ? (
          <>
            <h2>系统技术栈</h2>
            <ul className="tags">
              {p.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <h2>关键实现</h2>
            <div className="feature-list">
              {p.features.map((entry) => (
                <section key={entry.title}>
                  <h3>{entry.title}</h3>
                  <p>{entry.text}</p>
                </section>
              ))}
            </div>
            <h2>系统协作流程</h2>
            <ol className="process">
              {(p.process || p.features).map((step, i) => (
                <li key={step.title}>
                  <span aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h2>工程取舍</h2>
            <ul className="highlights">
              {p.highlights.map((entry) => <li key={entry}>{entry}</li>)}
            </ul>
          </>
        ) : (
          <>
            <h2>验证结果与交付</h2>
            <ul className="highlights">
              {p.results.map((entry) => <li key={entry}>{entry}</li>)}
            </ul>
            <div className="scope">
              <span className="eyebrow">VERIFICATION BOUNDARY</span>
              <h2>当前验证范围</h2>
              <p>{p.scope}</p>
            </div>
            <h2>素材与证据</h2>
            <ul className="highlights">
              {(p.evidence || [p.scope]).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </>
        )}
      </section>
      <div className="document-actions">
        <button className="solid" aria-pressed={saved} onClick={onSave}>
          {saved ? "✓ 已收藏" : "＋ 收藏项目"}
          <small>本设备</small>
        </button>
        <button className="text-button" onClick={onExport}>
          导出简介 ↓
        </button>
      </div>
      <section className="project-media">
        <div className="section-heading">
          <h2>影像记录</h2>
          <span>{p.media.length} RECORDS</span>
        </div>
        <div className="media-grid">
          {p.media.map((m, i) => (
            <MediaTile
              key={m.id}
              media={m}
              onOpen={() => onMedia(p.media, i)}
            />
          ))}
        </div>
      </section>
      <button className="next-project" onClick={onNext}>
        阅读下一项目 <span>→</span>
      </button>
    </article>
  );
}
