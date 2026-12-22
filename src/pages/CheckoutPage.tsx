import { useMemo, useState } from 'react';
import { PRODUCTS, SHIPPING } from '../content/catalog';
import { useApp, useImageTick } from '../app/store';
import { go } from '../router';
import { getSdk } from '../integrations/sdk';
import { confirmedOrderId } from '../app/order-result';

function money(n: number): string { return '€' + n.toFixed(2); }
function validEmail(v: string): boolean { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

export function CheckoutPage() {
  const { t, prod, cart, total, clear } = useApp();
  const images = useImageTick();
  const [step, setStep] = useState<'ship' | 'pay' | 'done'>('ship');
  const [shipId, setShipId] = useState('std');
  const [payId, setPayId] = useState('card');
  const [form, setForm] = useState({ email: '', name: '', addr: '', city: '', zip: '', card: '', exp: '', cvc: '' });
  const [err, setErr] = useState<{ email?: string; card?: string }>({});
  const [orderRef, setOrderRef] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const shipOpt = SHIPPING.find((s) => s.id === shipId) || SHIPPING[0];
  const shippingCost = total >= shipOpt.freeOver ? 0 : shipOpt.cost;
  const grand = total + (cart.length ? shippingCost : 0);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const toPayment = () => {
    if (!validEmail(form.email)) { setErr({ email: t('co.err_email') }); return; }
    if (!form.name.trim() || !form.addr.trim() || !form.city.trim() || !form.zip.trim()) { setSubmitError(t('co.required')); return; }
    setSubmitError(''); setErr({}); setStep('pay');
  };

  const place = async () => {
    if (submitting || !cart.length) return;
    setSubmitting(true);
    setSubmitError('');
    try {
      const result = await getSdk().submitOrder({
        items: cart.map(c => ({ key: c.key, qty: c.qty })),
        currency: 'EUR',
        totals: { subtotal: total, shipping: shippingCost, total: grand },
        customer: { email: form.email, name: form.name, address: form.addr, city: form.city, postalCode: form.zip },
        shippingOption: shipId, payment: payId,
      });
      const reference = confirmedOrderId(result);
      if (!reference) {
        setSubmitError(t(result.unconfigured ? 'co.unconfigured' : 'co.failed'));
        return;
      }
      setOrderRef(reference);
      clear();
      setStep('done');
    } catch { setSubmitError(t('co.failed')); }
    finally { setSubmitting(false); }
  };

  const items = useMemo(() => cart.map((c) => ({ ...c, ln: prod(c.key) })), [cart, prod]);

  if (step === 'done') {
    return (
      <div className="co">
        <div className="co-inner" style={{ opacity: 1, pointerEvents: 'auto' }}>
          <div className="co-done">
            <div className="co-done-badge">✓</div>
            <h2 className="co-h">{t('co.thanks')}</h2>
            <p className="co-sub">{t('co.order')} <b>{orderRef}</b></p>
            <p className="co-sub">{form.email}</p>
            <button className="co-btn primary" style={{ marginTop: 20 }} onClick={() => go({ name: 'home' })}>{t('cart.back')}</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="co">
      <div className="co-inner" style={{ opacity: 1, pointerEvents: 'auto' }}>
        <div className="co-top">
          <h1 className="co-brand">{t('co.brand')}</h1>
          <button className="co-close" onClick={() => go(cart.length ? { name: 'cart' } : { name: 'home' })}>×</button>
        </div>
        <div className="co-steps">
          <span className={'dot' + (step === 'ship' ? ' active' : ' done')}><b>{step === 'ship' ? '1' : '✓'}</b>{t('co.shipping')}</span>
          <span className="bar-line" />
          <span className={'dot' + (step === 'pay' ? ' active' : '')}><b>2</b>{t('co.payment_h')}</span>
        </div>
        <p className="co-sub" role="status">{t('co.demo')}</p>
        {submitError && <p className="co-err" role="alert">{submitError}</p>}
        <div className="co-body">
          <div className="co-main">
            {step === 'ship' && (
              <div className="co-form show">
                <h3 className="co-h">{t('co.shipping')}</h3>
                <p className="co-sub">{t('co.shipping_line')}</p>
                {SHIPPING.map((s) => (
                  <label key={s.id} className={'co-opt' + (shipId === s.id ? ' sel' : '')}>
                    <input type="radio" name="ship" checked={shipId === s.id} onChange={() => setShipId(s.id)} />
                    <div>
                      <div>{t('ship.' + s.id)}</div>
                      <div style={{ opacity: .6, fontSize: 13 }}>{t('ship.' + s.id + '_d')}</div>
                    </div>
                    <b style={{ marginLeft: 'auto' }}>{total >= (s.freeOver || Infinity) ? '—' : money(s.cost)}</b>
                  </label>
                ))}
                <div className="co-field">
                  <label className="co-label" htmlFor="delivery-email">{t('co.email')}</label>
                  <input id="delivery-email" type="email" className="co-input" value={form.email} placeholder={t('co.email_ph')} onChange={(e) => set('email', e.target.value)} />
                  <div className="co-err">{err.email}</div>
                </div>
                <div className="co-field"><label className="co-label" htmlFor="delivery-name">{t('co.name')}</label><input id="delivery-name" className="co-input" value={form.name} onChange={(e) => set('name', e.target.value)} /></div>
                <div className="co-field"><label className="co-label" htmlFor="delivery-address">{t('co.address')}</label><input id="delivery-address" className="co-input" value={form.addr} onChange={(e) => set('addr', e.target.value)} /></div>
                <div className="co-field row2">
                  <div><label className="co-label" htmlFor="delivery-city">{t('co.city')}</label><input id="delivery-city" className="co-input" value={form.city} onChange={(e) => set('city', e.target.value)} /></div>
                  <div><label className="co-label" htmlFor="delivery-zip">{t('co.zip')}</label><input id="delivery-zip" className="co-input" value={form.zip} onChange={(e) => set('zip', e.target.value)} /></div>
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
                  <button className="co-btn ghost" onClick={() => go({ name: 'cart' })}>{t('cart.back')}</button>
                  <button className="co-btn primary" onClick={toPayment}>{t('co.to_payment')}</button>
                </div>
              </div>
            )}
            {step === 'pay' && (
              <div className="co-form show">
                <h3 className="co-h">{t('co.payment_h')}</h3>
                <p className="co-sub">{t('co.payment_sub')}</p>
                {(['card', 'paypal', 'klarna'] as const).map((id) => (
                  <label key={id} className={'co-opt' + (payId === id ? ' sel' : '')}>
                    <input type="radio" name="pay" checked={payId === id} onChange={() => setPayId(id)} />
                    <div>
                      <div>{t('pay.' + id)}</div>
                      <div style={{ opacity: .6, fontSize: 13 }}>{t('pay.' + id + '_d')}</div>
                    </div>
                  </label>
                ))}
                {payId === 'card' && (
                  <div>
                    <div className="co-field"><label className="co-label" htmlFor="delivery-cardnum">{t('co.cardnum')}</label><input id="delivery-cardnum" className="co-input" value={form.card} placeholder={t('co.card_ph')} onChange={(e) => set('card', e.target.value)} /><div className="co-err">{err.card}</div></div>
                    <div className="co-field row2">
                      <div><label className="co-label" htmlFor="delivery-exp">{t('co.exp')}</label><input id="delivery-exp" className="co-input" placeholder="MM/YY" value={form.exp} onChange={(e) => set('exp', e.target.value)} /></div>
                      <div><label className="co-label">CVC</label><input className="co-input" value={form.cvc} onChange={(e) => set('cvc', e.target.value)} /></div>
                    </div>
                  </div>
                )}
                <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
                  <button className="co-btn ghost" onClick={() => setStep('ship')}>{t('cart.back')}</button>
                  <button className="co-btn primary" onClick={place} disabled={submitting || !cart.length}>{t('co.place')} · {money(grand)}</button>
                </div>
              </div>
            )}
          </div>
          <aside className="co-sum">
            <h3>{t('cart.title')}</h3>
            <div className="co-sum-items">
              {items.map((c) => (
                <div className="co-sum-item" key={c.key}>
                  <div className="co-sum-thumb">{images[c.key] ? <img src={images[c.key]} alt="" /> : null}</div>
                  <div className="co-sum-name">{c.ln.name}<span>× {c.qty}</span></div>
                </div>
              ))}
            </div>
            <div className="co-sum-row"><span>{t('co.subtotal')}</span><span>{money(total)}</span></div>
            <div className="co-sum-row"><span>{t('co.shipping')}</span><span>{shippingCost ? money(shippingCost) : '—'}</span></div>
            <div className="co-sum-row total"><span>{t('cart.total')}</span><b>{money(grand)}</b></div>
          </aside>
        </div>
      </div>
    </div>
  );
}
