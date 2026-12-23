// AI 自動化省時計算機（2026-12 新增）— 免費互動小工具
// 設計邏輯：訪客算的是「自己公司」的數字才有感；公式全部攤開顯示（信任關鍵）
// 視覺語言對齊 AIService 區：白卡 + #e3e6e4 邊框 + 14px 圓角 + 品牌綠數字
import { useState } from 'react';

const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

const labelStyle = {
  display: 'block',
  fontSize: '14px',
  fontWeight: 'bold',
  color: '#5F6A64',
  marginBottom: '6px',
};

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  fontSize: '16px',
  color: '#212529',
  background: '#fff',
  border: '1px solid #cfd6d2',
  borderRadius: '10px',
  textAlign: 'center',
};

const SavingsCalculator = () => {
  const [hours, setHours] = useState('10');
  const [rate, setRate] = useState('400');
  const [pct, setPct] = useState(60);

  // 計算一律用夾限後的值，輸入框先放任使用者打字、失焦再校正
  const h = clamp(Number(hours) || 0, 1, 80);
  const r = Math.max(Number(rate) || 0, 0);
  const savedHoursExact = h * 52 * (pct / 100);
  const savedHours = Math.round(savedHoursExact * 10) / 10;
  const savedCost = Math.round(savedHoursExact * r);
  const fmt = (n) => n.toLocaleString('zh-TW', { maximumFractionDigits: 1 });

  return (
    <div
      style={{
        maxWidth: '720px',
        margin: '0 auto 48px',
        padding: '28px 24px',
        background: '#fff',
        border: '1px solid #e3e6e4',
        borderRadius: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        textAlign: 'center',
      }}
    >
      <h3 style={{ fontWeight: 'bold', fontSize: '22px', color: '#2D4234', marginBottom: '6px' }}>
        算算看：AI 自動化一年幫你省多少
      </h3>
      <p style={{ fontSize: '13.5px', color: '#a5a5a5', marginBottom: '20px' }}>
        例如：回報價單、客服回覆、名單整理、貼文排程
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', textAlign: 'left' }}>
        <div style={{ flex: '1 1 180px' }}>
          <label htmlFor="calc-hours" style={labelStyle}>
            每週花在重複作業的時數
          </label>
          <input
            id="calc-hours"
            type="number"
            min="1"
            max="80"
            step="1"
            inputMode="numeric"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            onBlur={() => setHours(String(h))}
            style={inputStyle}
          />
        </div>
        <div style={{ flex: '1 1 180px' }}>
          <label htmlFor="calc-rate" style={labelStyle}>
            平均人力時薪 NT$
          </label>
          <input
            id="calc-rate"
            type="number"
            min="0"
            step="10"
            inputMode="numeric"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            onBlur={() => setRate(String(r))}
            style={inputStyle}
          />
        </div>
        <div style={{ flex: '1 1 180px' }}>
          <label htmlFor="calc-pct" style={labelStyle}>
            可自動化比例：{pct}%
          </label>
          <input
            id="calc-pct"
            type="range"
            min="30"
            max="90"
            step="5"
            value={pct}
            onChange={(e) => setPct(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#1edda0', marginTop: '14px' }}
          />
        </div>
      </div>

      <div
        style={{
          marginTop: '24px',
          padding: '20px 16px',
          background: '#F5FCF9',
          border: '1px solid #e3e6e4',
          borderRadius: '12px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '14px', color: '#5F6A64' }}>一年省下工時</div>
            <div
              style={{
                fontSize: '30px',
                fontWeight: 'bold',
                color: '#14b586',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {fmt(savedHours)} 小時
            </div>
          </div>
          <div>
            <div style={{ fontSize: '14px', color: '#5F6A64' }}>一年省下成本</div>
            <div
              style={{
                fontSize: '30px',
                fontWeight: 'bold',
                color: '#14b586',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              NT$ {savedCost.toLocaleString('zh-TW')}
            </div>
          </div>
        </div>
        <p
          style={{
            fontSize: '13px',
            color: '#5F6A64',
            marginTop: '10px',
            marginBottom: 0,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {fmt(h)} 小時 × 52 週 × {pct}% × NT${r.toLocaleString('zh-TW')} = NT$ {savedCost.toLocaleString('zh-TW')}
        </p>
      </div>

      <a
        href="https://links.code-tw.com/#contact"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-block',
          marginTop: '20px',
          backgroundColor: '#1edda0',
          color: '#fff',
          fontWeight: 'bold',
          fontSize: '17px',
          padding: '12px 32px',
          borderRadius: '999px',
          textDecoration: 'none',
        }}
      >
        想知道怎麼自動化這些流程 → 免費聊聊
      </a>
    </div>
  );
};

export default SavingsCalculator;
