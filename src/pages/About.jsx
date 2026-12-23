export default function About({ projects, site }) {
  return (
    <main className="page about">
      <div className="page-heading">
        <p className="eyebrow">FIELDNOTES / ABOUT THIS ARCHIVE</p>
        <h1>{site.owner}</h1>
        <p>{site.education}</p>
        <p>{site.focus}</p>
      </div>
      <div className="about-layout">
        <section>
          <h2>AI 应用与智能体开发</h2>
          <p>{site.about}</p>
          <h2>我在项目中做什么</h2>
          <div className="feature-list">
            {site.capabilities.map((entry) => (
              <section key={entry.title}>
                <h3>{entry.title}</h3>
                <p>{entry.text}</p>
              </section>
            ))}
          </div>
          <h2>项目实践</h2>
          <div className="about-projects">
            {projects.map((p) => (
              <a key={p.slug} href={`#/project/${p.slug}`}>
                <span>
                  <small>{p.role}</small>
                  {p.title}
                </span>
                <span>↗</span>
              </a>
            ))}
          </div>
        </section>
        <aside>
          <section>
            <h2>阅读项目</h2>
            <p>
              项目页按背景、个人职责、系统实现和验证结果展开。可切换标签查看技术细节，也可播放演示或导出项目简介。
            </p>
          </section>
          <section>
            <h2>影像说明</h2>
            <p>
              影像来自项目原始录屏、实物照片与演示文稿。机器人装箱视频为 Unity 仿真，眼镜视频为硬件原型演示，《骸骨王庭》展示游戏实机画面。完整验证范围见各项目页。
            </p>
          </section>
          <section>
            <h2>设计与开源致谢</h2>
            <p>
              交互参考{" "}
              <a
                href="https://github.com/LBEILC/RhineLabUI"
                target="_blank"
                rel="noreferrer"
              >
                RhineLabUI ↗
              </a>{" "}
              的档案阵列、抽取转场与检索体验。部分运动数学代码依据 MIT
              许可使用。本站与原参考品牌无隶属关系。
            </p>
            <a
              className="text-button"
              href="./licenses/RhineLabUI-MIT.txt"
              target="_blank"
              rel="noreferrer"
            >
              查看代码许可 ↗
            </a>
          </section>
        </aside>
      </div>
    </main>
  );
}
