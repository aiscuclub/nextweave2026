import { alternates, finalists, type FinalsEntry } from "../data/finalsRoster";

interface RosterProps {
  id: string;
  title: string;
  entries: FinalsEntry[];
  showPriority?: boolean;
}

function Roster({ id, title, entries, showPriority = false }: RosterProps) {
  return (
    <section id={id} className="finals-roster" aria-labelledby={id + "-title"}>
      <h3 id={id + "-title"}>{title}<span>{entries.length} 件</span></h3>
      <table aria-labelledby={id + "-title"}>
        <thead>
          <tr>
            {showPriority && <th scope="col" className="roster-priority">順位</th>}
            <th scope="col" className="roster-team">隊伍名稱</th>
            <th scope="col">作品名稱</th>
          </tr>
        </thead>
        <tbody>
          {entries.map(({ team, project }, index) => (
            <tr key={project}>
              {showPriority && <td className="roster-priority">{index + 1}</td>}
              <th scope="row">{team}</th>
              <td>{project}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export function FinalsSection() {
  return (
    <section id="finals" className="finals" aria-labelledby="finals-title">
      <header className="finals-header">
        <h2 id="finals-title">決賽公告</h2>
        <nav aria-label="決賽公告導覽">
          <a href="#finalists">正取名單</a>
          <a href="#alternates">備取順位</a>
          <a href="#finals-guide">參賽須知</a>
        </nav>
      </header>

      <section id="finals-guide" aria-labelledby="finals-guide-title">
        <h3 id="finals-guide-title">決賽參賽須知</h3>
        <div className="finals-dates">
          <article>
            <h4>線上工作坊暨決賽說明會</h4>
            <p className="finals-date"><time dateTime="2026-12-06T19:00:00+08:00">12/6（日）19:00–21:00</time></p>
            <p>每支正取隊伍須至少派一位成員參加 Google Meet，完成簽到及簽退。會議連結請留意報名信箱。</p>
            <p>內容包括生成式 AI 工具實作、法學議題、決賽流程、評分標準與案例，以及作品繳交方式。</p>
          </article>
          <article>
            <h4>決賽資料繳交</h4>
            <p className="finals-date"><time dateTime="2026-12-25T23:59:00+08:00">12/25（五）23:59 前</time></p>
            <p>請繳交決賽簡報（PPT）及展示成品。繳交方式將於說明會公布，請依主辦單位後續通知辦理。</p>
          </article>
          <article>
            <h4>實體決賽暨頒獎典禮</h4>
            <p className="finals-date"><time dateTime="2026-12-27T13:00:00+08:00">12/27（日）13:00–19:00</time></p>
            <p>地點為東吳大學城中校區遊藝廣場。各隊現場口頭提案，以原型實作或影片展示成果，並接受評審提問。當日公布結果並頒獎。</p>
          </article>
        </div>
        <div className="finals-notice">
          <h4>出席與備取遞補</h4>
          <p>正取隊伍若無法出席說明會、決賽或配合必要安排，請儘速回覆通知信或聯絡<a href="mailto:ai.scu.club@gmail.com">主辦單位</a>。主辦方確認名額釋出後，將依下列備取順位，以電子郵件逐一通知。</p>
          <p>備取隊伍收到主辦方正式遞補通知後，才取得決賽資格。請持續留意報名時填寫的信箱。競賽事項以正式簡章與主辦單位公告為準。</p>
        </div>
      </section>

      <Roster id="finalists" title="決賽正取名單" entries={finalists} />
      <Roster id="alternates" title="備取名單" entries={alternates} showPriority />
    </section>
  );
}
