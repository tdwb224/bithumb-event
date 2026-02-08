'use client';

import React, { useState } from 'react';

export default function Home() {
  // ▼ 사용자님 정보
  const myCode = "BPQFYPQ5NR";
  const myLink = "https://m.bithumb.com/react/referral/guide?referral=BPQFYPQ5NR";
  
  const [showToast, setShowToast] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(myCode);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div style={{ backgroundColor: '#f4f4f4', minHeight: '100vh', display: 'flex', justifyContent: 'center', fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}>
      
      <div style={{ maxWidth: '480px', width: '100%', backgroundColor: 'white', minHeight: '100vh', paddingBottom: '100px', boxShadow: '0 0 20px rgba(0,0,0,0.05)' }}>
        
        {/* 1. 메인 헤더 */}
        <div style={{ background: '#e4550b', padding: '50px 20px', color: 'white', textAlign: 'center' }}>
          <div style={{ display: 'inline-block', backgroundColor: 'rgba(0,0,0,0.2)', padding: '5px 12px', borderRadius: '20px', fontSize: '13px', marginBottom: '15px' }}>
            ⚡️ 기간 한정 이벤트
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: '800', margin: '0 0 10px 0', lineHeight: '1.3' }}>
            빗썸 가입하고<br/>
            <span style={{ borderBottom: '3px solid rgba(255,255,255,0.5)' }}>현금 7만원</span> 받기
          </h1>
          <p style={{ fontSize: '16px', opacity: 0.9, marginTop: '10px' }}>
            KB국민은행 계좌만 있으면 OK!
          </p>
        </div>

        {/* 2. 본문 */}
        <div style={{ padding: '30px 20px', marginTop: '-30px', borderTopLeftRadius: '24px', borderTopRightRadius: '24px', backgroundColor: 'white' }}>
          
          {/* STEP 1 */}
          <div style={cardStyle}>
            <span style={stepBadgeStyle}>STEP 01</span>
            <h3 style={titleStyle}>빗썸 앱 다운로드</h3>
            <p style={descStyle}>스토어에서 <strong>'빗썸'</strong>을 검색해서 설치하세요.</p>
          </div>

          <div style={arrowStyle}>▼</div>

          {/* STEP 2 (코드복사) */}
          <div style={{ ...cardStyle, border: '2px solid #e4550b', backgroundColor: '#fff8f5' }}>
            <span style={{ ...stepBadgeStyle, backgroundColor: '#e4550b' }}>STEP 02 (필수)</span>
            <h3 style={{ ...titleStyle, color: '#e4550b' }}>가입 시 코드 입력</h3>
            <p style={descStyle}>가입 화면에서 <strong>초대 코드</strong>를 꼭 넣어야<br/>7만원 혜택 대상자가 됩니다.</p>
            
            <div style={{ marginTop: '15px', backgroundColor: 'white', padding: '15px', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px dashed #e4550b' }}>
              <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#333' }}>{myCode}</span>
              <button onClick={copyCode} style={copyBtnStyle}>복사하기</button>
            </div>
          </div>

          <div style={arrowStyle}>▼</div>

          {/* STEP 3 (KB국민은행) - 수정됨 */}
          <div style={cardStyle}>
            <span style={{ ...stepBadgeStyle, backgroundColor: '#6a6a6a' }}>STEP 03</span>
            <h3 style={titleStyle}>KB국민은행 계좌 연결</h3>
            <p style={descStyle}>
              본인 명의의 <strong>KB국민은행 계좌</strong>를 연결하세요.<br/>
              <span style={{ fontSize: '13px', color: '#888', marginTop: '5px', display: 'block' }}>
                (계좌가 없다면 'KB스타뱅킹' 앱에서 바로 개설 가능)
              </span>
            </p>
          </div>

          <div style={arrowStyle}>▼</div>

          {/* STEP 4 (입금 및 거래) - 수정됨 */}
          <div style={cardStyle}>
            <span style={stepBadgeStyle}>STEP 04</span>
            <h3 style={titleStyle}>첫 입금 & 거래하기</h3>
            <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px', marginTop: '10px' }}>
              <p style={{ margin: '0 0 8px 0', fontSize: '15px', fontWeight: 'bold' }}>✅ 1만 원 이상 입금하기</p>
              <p style={{ margin: 0, fontSize: '14px', color: '#555' }}>
                (코인 최소 구매 금액이 1,000원이므로<br/>넉넉하게 1만 원 입금을 추천드려요!)
              </p>
              <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '10px 0' }} />
              <p style={{ margin: '0', fontSize: '15px', fontWeight: 'bold' }}>✅ 아무 코인이나 1번 사기</p>
            </div>
            <p style={{ fontSize: '13px', color: '#e4550b', marginTop: '10px', fontWeight: 'bold' }}>
              💡 팁: 리플(XRP) 같은 싼 코인을<br/>딱 1,000원 어치만 샀다가 바로 파세요!
            </p>
          </div>

          <div style={arrowStyle}>▼</div>

          {/* FINAL STEP */}
          <div style={{ ...cardStyle, backgroundColor: '#222', color: 'white' }}>
            <span style={{ ...stepBadgeStyle, backgroundColor: '#ffbc00', color: 'black' }}>FINAL</span>
            <h3 style={{ ...titleStyle, color: 'white' }}>7만원 받기 버튼 클릭</h3>
            <p style={{ ...descStyle, color: '#ccc' }}>
              미션 완료 후 앱 내 <strong>[더보기] - [혜택존]</strong>에서<br/>
              <span style={{ color: '#ffbc00', fontWeight: 'bold' }}>'리워드 받기'</span> 버튼을 눌러야 지급됩니다.
            </p>
          </div>

        </div>

        {/* 3. 하단 고정 버튼 */}
        <div style={{
          position: 'fixed', bottom: 0, left: 0, right: 0,
          padding: '20px',
          background: 'linear-gradient(to top, white 90%, transparent)',
          display: 'flex', justifyContent: 'center'
        }}>
          <a 
            href={myLink} target="_blank" rel="noopener noreferrer"
            style={{
              maxWidth: '440px', width: '100%',
              backgroundColor: '#e4550b', color: 'white',
              padding: '18px 0', borderRadius: '12px',
              fontSize: '18px', fontWeight: 'bold', textAlign: 'center', textDecoration: 'none',
              boxShadow: '0 5px 20px rgba(228, 85, 11, 0.4)'
            }}
          >
            초대장 수락하고 시작하기
          </a>
        </div>

        {/* 토스트 메시지 */}
        {showToast && (
          <div style={{
            position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            backgroundColor: 'rgba(0,0,0,0.8)', color: 'white', padding: '12px 24px', borderRadius: '25px',
            fontSize: '14px', zIndex: 1000
          }}>
            ✅ 코드가 복사되었습니다!
          </div>
        )}

      </div>
    </div>
  );
}

// ▼ 스타일 변수
const cardStyle = {
  backgroundColor: 'white',
  padding: '25px',
  borderRadius: '16px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
  marginBottom: '10px'
};

const stepBadgeStyle = {
  display: 'inline-block',
  backgroundColor: '#333',
  color: 'white',
  fontSize: '11px',
  fontWeight: 'bold',
  padding: '4px 8px',
  borderRadius: '4px',
  marginBottom: '10px'
};

const titleStyle = {
  fontSize: '19px',
  fontWeight: 'bold',
  color: '#222',
  margin: '0 0 10px 0'
};

const descStyle = {
  fontSize: '15px',
  color: '#555',
  lineHeight: '1.6',
  margin: 0
};

const arrowStyle = {
  textAlign: 'center' as 'center',
  color: '#ddd',
  fontSize: '20px',
  margin: '10px 0'
};

const copyBtnStyle = {
  backgroundColor: '#e4550b',
  color: 'white',
  border: 'none',
  padding: '8px 16px',
  borderRadius: '6px',
  fontWeight: 'bold',
  cursor: 'pointer',
  fontSize: '14px'
};