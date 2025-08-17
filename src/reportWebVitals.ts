export function logVitals() {
  import('web-vitals').then(({ onCLS, onFID, onLCP, onTTFB, onINP }) => {
    const log = (m: any) => console.info('[web-vitals]', m.name, Math.round(m.value), m);
    onCLS(log); onFID(log); onLCP(log); onTTFB(log); if (onINP) onINP(log);
  });
}
if (process.env.NODE_ENV !== 'production') {
  // this file can be imported from your app entry to enable logs in dev
  // e.g., import './reportWebVitals'
}
