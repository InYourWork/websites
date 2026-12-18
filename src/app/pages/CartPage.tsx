// Cart page — a real routed React component reading the shared store cart (which the
// hero's browse add also writes to), with quantity stepper, remove, line totals and a
// route into checkout. Survives navigation because the cart lives in the store.
import { PRODUCTS } from '../../three/data';
import { useApp, useImageTick } from '../store';
import { go } from '../../router';

function money(n: number): string {
  return '€' + n.toFixed(2);
}

export function CartPage() {
  const { t, prod, cart, remove, add, total, count } = useApp();
  const images = useImageTick();

  return (
    <div className="pl-inner">
      <div className="pl-head">
        <div>
          <div className="pl-eyebrow">{count} {t(count === 1 ? 'cart.itemsOne' : 'cart.itemsMany')}</div>
          <h2 className="pl-title">{t('cart.title')}</h2>
          <a className="pl-close" href="#/list">{t('cart.back')}</a>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="cart-pg-empty">
          <p>{t('cart.empty')}</p>
          <button className="rd-btn" onClick={() => go({ name: 'list' })}>{t('list.title')}</button>
        </div>
      ) : (
        <div className="cart-pg">
          <div className="cart-pg-lines">
            {cart.map((line) => {
              const ln = prod(line.key);
              const price = PRODUCTS[line.key]?.price ?? '';
              return (
                <div className="cart-pg-line" key={line.key}>
                  <div className="cart-pg-thumb" onClick={() => go({ name: 'product', key: line.key })}>
                    {images[line.key] ? <img src={images[line.key]} alt={ln.name} /> : null}
                  </div>
                  <div className="cart-pg-info">
                    <div className="cart-pg-name">{ln.name}</div>
                    <div className="cart-pg-price">{price}</div>
                  </div>
                  <div className="cart-pg-qty">
                    <button onClick={() => remove(line.key)}>−</button>
                    <span>{line.qty}</span>
                    <button onClick={() => add(line.key)}>+</button>
                  </div>
                  <div className="cart-pg-line-total">{money((parseFloat((price.match(/[\d.]+/) || ['0'])[0])) * line.qty)}</div>
                  <button className="cart-pg-remove" onClick={() => { for (let i = 0; i < line.qty; i++) remove(line.key); }}>{t('cart.remove')}</button>
                </div>
              );
            })}
          </div>
          <div className="cart-pg-foot">
            <div className="cart-pg-total"><span>{t('cart.total')}</span><b>{money(total)}</b></div>
            <button className="pd-add" onClick={() => go({ name: 'checkout' })}>{t('cart.checkout')}</button>
          </div>
        </div>
      )}
    </div>
  );
}
