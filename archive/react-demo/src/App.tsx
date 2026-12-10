import { useMemo, useState, type FormEvent } from "react";
import { challengeBadges, miniBadges, monthlyBadges, puzzlePieces, tierFrames } from "./data/catalog";
import { isUnlocked, statusClass, statusLabel, type BadgeStatus } from "./domain/status";
import { DEMO_SALE_CODE, getChallengeStatus, lookupSaleCode, type DemoProfile } from "./services/demoRepository";

function StatusPill({ status }: { status: BadgeStatus }) {
  return <span className={"status-pill status-" + statusClass(status)}>{statusLabel(status)}</span>;
}

function App() {
  const [saleCode, setSaleCode] = useState(DEMO_SALE_CODE);
  const [profile, setProfile] = useState<DemoProfile | null>(() => lookupSaleCode(DEMO_SALE_CODE));
  const [message, setMessage] = useState("Đang xem hồ sơ mẫu để minh họa giao diện.");
  const [showAllChallenges, setShowAllChallenges] = useState(false);

  const unlockedMiniCount = useMemo(
    () => miniBadges.filter((badge) => profile && isUnlocked(profile.miniBadgeStatuses[badge.id] ?? "LOCKED")).length,
    [profile],
  );

  function handleLookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = lookupSaleCode(saleCode);
    setProfile(result);
    setMessage(
      result
        ? "Đã tìm thấy hồ sơ demo. Dữ liệu này không đại diện cho CBNV thật."
        : "Không tìm thấy Sale Code trong dữ liệu demo. Hãy thử mã mẫu OSF-PLUS-FULL-1111.",
    );
  }

  const visibleChallenges = showAllChallenges ? challengeBadges : challengeBadges.slice(0, 10);

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand-lockup" href="#top" aria-label="OCB OSUNFEST">
          <span className="brand-mark">OCB</span>
          <span className="brand-divider" />
          <span className="brand-event">OSUNFEST</span>
        </a>
        <div className="topbar-right">
          <span className="demo-indicator"><i /> DEMO ENVIRONMENT</span>
          <span className="season-label">PRODUCT HOLDING JOURNEY</span>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">ACHIEVEMENT HUB · 2026</p>
          <h1>Mảnh ghép <span>OCB</span></h1>
          <p className="hero-description">
            Mỗi hành trình là một mảnh ghép. Khám phá thành quả, mở khóa huy hiệu
            và hoàn thiện bức tranh OSUNFEST của bạn.
          </p>
          <div className="hero-tags">
            <span>✦ Hành trình sản phẩm</span>
            <span>◈ Bộ sưu tập huy hiệu</span>
            <span>⌁ Thử thách mỗi ngày</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />
          <div className="hero-medal">
            <span className="medal-star">✦</span>
            <strong>OCB</strong>
            <small>OSUNFEST</small>
          </div>
          <span className="spark spark-a">✦</span>
          <span className="spark spark-b">✧</span>
          <span className="spark spark-c">✦</span>
        </div>
      </section>

      <div className="page-content">
        <div className="section-heading">
          <div><p className="eyebrow">YOUR JOURNEY</p><h2>Hành trình của bạn</h2></div>
          <span className="demo-note">Dữ liệu minh họa — không phải dữ liệu nội bộ</span>
        </div>

        <div className="dashboard-grid">
          <section className="glass-panel profile-panel">
            <div className="panel-heading">
              <div><p className="panel-kicker">MEMBER LOOKUP</p><h3>Tra cứu hành trình</h3></div>
              <span className="panel-icon">⌕</span>
            </div>

            <form className="lookup-form" onSubmit={handleLookup}>
              <label htmlFor="sale-code">Sale Code</label>
              <div className="lookup-control">
                <input id="sale-code" value={saleCode} onChange={(event) => setSaleCode(event.target.value)} placeholder="Nhập Sale Code của bạn" autoComplete="off" />
                <button type="submit">Tra cứu <span>→</span></button>
              </div>
              <p className="helper-text">Mã thử nghiệm: OSF-PLUS-FULL-1111</p>
              {message && <p className="lookup-message" role="status">{message}</p>}
            </form>

            {profile ? (
              <>
                <div className="member-summary">
                  <div className="member-avatar">✦</div>
                  <div className="member-details"><strong>{profile.displayName}</strong><span>Sale Code: {profile.saleCode}</span></div>
                  <span className={"tier-chip tier-" + profile.productTier.toLowerCase()}>OCB {profile.productTier}</span>
                </div>
                <div className="progress-summary">
                  <div><span className="summary-label">Mini badge đã mở</span><strong>{unlockedMiniCount}<small>/{miniBadges.length}</small></strong></div>
                  <div className="progress-track"><span style={{ width: (unlockedMiniCount / miniBadges.length) * 100 + "%" }} /></div>
                </div>
              </>
            ) : (
              <div className="empty-profile"><span>⌕</span><strong>Chưa có hồ sơ phù hợp</strong><p>Nhập mã demo hợp lệ để xem các mảnh ghép và huy hiệu mẫu.</p></div>
            )}

            <div className="subsection-heading">
              <div><p className="panel-kicker">PRODUCT HOLDING</p><h4>Mini badge</h4></div>
              <span className="subsection-count">{profile ? unlockedMiniCount : 0}/{miniBadges.length}</span>
            </div>
            <div className="mini-badge-list">
              {miniBadges.map((badge) => {
                const status = profile?.miniBadgeStatuses[badge.id] ?? "LOCKED";
                return (
                  <article className={"mini-badge-card " + (isUnlocked(status) ? "is-unlocked" : "is-locked")} key={badge.id}>
                    <div className="mini-badge-icon">{badge.icon}</div>
                    <div className="mini-badge-copy"><span className="mini-badge-category">{badge.category}</span><strong>{badge.title}</strong><small>{badge.requirement}</small></div>
                    <StatusPill status={status} />
                  </article>
                );
              })}
            </div>
          </section>

          <div className="right-column">
            <section className="glass-panel puzzle-panel">
              <div className="panel-heading">
                <div><p className="panel-kicker">COLLECT YOUR PIECES</p><h3>Mảnh ghép OCB</h3></div>
                <span className="panel-icon">▧</span>
              </div>
              <p className="panel-description">Mảnh đã mở hiển thị màu sắc; mảnh chưa mở vẫn được giữ lại để bạn theo dõi hành trình.</p>
              <div className="puzzle-board">
                {puzzlePieces.map((piece, index) => {
                  const unlocked = Boolean(profile?.unlockedPuzzlePieceIds.includes(piece.id));
                  return (
                    <div className={"puzzle-piece " + (unlocked ? "piece-open" : "piece-locked")} key={piece.id}>
                      <span className="piece-number">0{index + 1}</span><span className="piece-symbol">{unlocked ? "✦" : "◇"}</span>
                      <strong>{piece.title}</strong><small>{piece.subtitle}</small><span className="piece-state">{unlocked ? "ĐÃ MỞ" : "LOCKED"}</span>
                    </div>
                  );
                })}
              </div>
              <div className="puzzle-footnote"><span>✦</span><p>Tiếp tục hoàn thiện các mảnh ghép để khám phá trọn vẹn hành trình.</p></div>
            </section>

            <section className="glass-panel frame-panel">
              <div className="panel-heading compact-heading">
                <div><p className="panel-kicker">MILESTONE COLLECTION</p><h3>Khung thành tựu</h3></div>
                <span className="view-only">HIỂN THỊ TẤT CẢ CẤP</span>
              </div>
              <div className="tier-frame-grid">
                {tierFrames.map((frame) => (
                  <article className={"tier-frame tier-frame-" + frame.tone} key={frame.id}>
                    <div className="frame-emblem"><span>{frame.tone === "diamond" ? "◇" : "✦"}</span></div>
                    <strong>{frame.title}</strong><small>{frame.subtitle}</small><StatusPill status={frame.status} />
                  </article>
                ))}
              </div>
              <p className="rule-pending">Mốc nâng hạng Silver / Gold / Diamond đang chờ xác nhận rule chính thức.</p>
            </section>
          </div>
        </div>

        <section className="glass-panel collection-panel">
          <div className="collection-header">
            <div className="panel-heading"><div><p className="panel-kicker">MONTHLY RECOGNITION</p><h3>Huy hiệu tháng</h3><p className="panel-description">Bộ sưu tập 12 tháng trong năm. Tháng 11 được mở trong dữ liệu mockup demo.</p></div></div>
            <div className="collection-stat"><strong>{profile?.monthlyBadgeIds.length ?? 0}<small>/12</small></strong><span>Huy hiệu demo đã mở</span></div>
          </div>
          <div className="badge-grid monthly-grid">
            {monthlyBadges.map((badge) => {
              const status: BadgeStatus = profile?.monthlyBadgeIds.includes(badge.id) ? "ACHIEVED" : "LOCKED";
              return (
                <article className={"collection-badge " + (isUnlocked(status) ? "badge-achieved" : "badge-locked")} key={badge.id}>
                  <div className="badge-art"><span className="badge-ribbon">{badge.title.replace("Tháng ", "T")}</span><span className="badge-art-icon">{badge.icon}</span><span className="badge-art-caption">OSUNFEST</span>{!isUnlocked(status) && <span className="lock-overlay">▣</span>}</div>
                  <strong>{badge.title}</strong><StatusPill status={status} />
                </article>
              );
            })}
          </div>
          <p className="collection-footnote">Trạng thái tháng trong bản demo chỉ phục vụ minh họa giao diện, không xác nhận quyền lợi hoặc điểm thưởng thực tế.</p>
        </section>

        <section className="glass-panel collection-panel challenge-panel">
          <div className="collection-header">
            <div className="panel-heading"><div><p className="panel-kicker">COLLECT · COMPLETE · CELEBRATE</p><h3>Huy hiệu thử thách</h3><p className="panel-description">25 huy hiệu demo, chia thành 5 nhóm sản phẩm.</p></div></div>
            <button className="text-button" type="button" onClick={() => setShowAllChallenges((current) => !current)}>{showAllChallenges ? "Thu gọn ↑" : "Xem tất cả 25 huy hiệu →"}</button>
          </div>
          <div className="badge-grid challenge-grid">
            {visibleChallenges.map((badge) => {
              const status = profile ? getChallengeStatus(profile, badge.id) : "LOCKED";
              return (
                <article className={"collection-badge challenge-badge " + (isUnlocked(status) ? "badge-achieved" : "badge-locked")} key={badge.id}>
                  <div className="badge-art"><span className="badge-category">{badge.category}</span><span className="badge-art-icon">{badge.icon}</span><span className="badge-art-caption">CHALLENGE</span>{!isUnlocked(status) && <span className="lock-overlay">▣</span>}</div>
                  <strong>{badge.title}</strong><StatusPill status={status} />
                </article>
              );
            })}
          </div>
          <div className="challenge-groups"><span>◉ TÀI KHOẢN</span><span>⌁ OMNI</span><span>▤ DEBIT</span><span>◇ CREDIT</span><span>✧ SAVINGS</span></div>
        </section>

        <footer className="footer">
          <div className="footer-brand"><strong>OCB</strong><span>OSUNFEST</span></div>
          <p>Achievement Hub · Product Holding Journey</p>
          <small>DEMO ONLY — Không kết nối hệ thống OCB hoặc dữ liệu CBNV thực tế.</small>
        </footer>
      </div>
    </main>
  );
}

export default App;