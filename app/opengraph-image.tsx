import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'offers.txt: the Promo Truth File';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#faf9f6',
        }}
      >
        <div style={{ width: 14, height: '100%', background: '#1e6b40', display: 'flex' }} />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '64px 72px',
            flex: 1,
          }}
        >
          <div style={{ display: 'flex', fontSize: 24, letterSpacing: 4, color: '#1e6b40', fontWeight: 600 }}>
            OFFERS/1.0 · AN OPEN STANDARD FOR PROMO TRUTH
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 66,
              lineHeight: 1.12,
              color: '#171512',
              fontWeight: 700,
              maxWidth: 1000,
            }}
          >
            Every coupon code that fails at your checkout is a customer you almost lost.
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', fontSize: 30, color: '#171512', fontWeight: 700 }}>
              offers<span style={{ color: '#1e6b40' }}>.txt</span>
            </div>
            <div style={{ display: 'flex', fontSize: 22, color: '#5c5751' }}>
              The Promo Truth File · Invented by Pierre Subeh
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
