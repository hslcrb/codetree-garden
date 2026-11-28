import { Icon } from './Icons.jsx'

export default function PendingContributions() {
  return <>
    <p>GitHub 접수는 새 저장소 공개 후 열립니다. 양식과 프로젝트는 지금 내려받을 수 있어요.</p>
    <div className="contribute-grid pending-contributions">
      <details>
        <summary className="contribute-option">
          <span className="option-icon"><Icon name="issue" size={24} /></span>
          <strong>이슈로 작품 추천</strong>
          <span className="disclosure-arrow" aria-hidden="true">⌄</span>
        </summary>
        <div className="pending-instructions">
          <p>양식을 메모장에서 열고 작품명, 작가, 원작 주소와 마음에 든 장면을 적어 두세요. 접수가 열리면 같은 내용으로 추천할 수 있어요.</p>
          <a href="./downloads/tree-request.md" download>추천 양식 받기 (.md)</a>
        </div>
      </details>
      <details>
        <summary className="contribute-option">
          <span className="option-icon"><Icon name="pull" size={24} /></span>
          <strong>PR로 직접 전시</strong>
          <span className="disclosure-arrow" aria-hidden="true">⌄</span>
        </summary>
        <div className="pending-instructions">
          <p>압축을 풀고 <code>CONTRIBUTING.md</code>의 작은 소나무 예제를 열어 보세요. <code>src/trees/</code>에 미리보기와 소개 카드를 함께 추가하는 방법이 담겨 있어요.</p>
          <a href="./downloads/codetree-garden.zip" download>소스와 기여 안내 받기 (.zip)</a>
        </div>
      </details>
    </div>
    <style>{`
      .pending-contributions { margin-top: 12px; align-items: start; }
      .pending-contributions summary { cursor: pointer; list-style: none; }
      .pending-contributions summary::-webkit-details-marker { display: none; }
      .pending-contributions .disclosure-arrow { margin-left: auto; font-size: 1.3em; line-height: 1; }
      .pending-contributions details[open] .disclosure-arrow { transform: rotate(180deg); }
      .pending-instructions { padding: 12px 18px 6px; font-size: .9rem; line-height: 1.7; }
      .pending-instructions a { display: inline-block; margin-top: 8px; font-weight: 700; text-decoration: underline; }
    `}</style>
  </>
}
