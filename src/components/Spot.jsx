// A soft light that follows the pointer across a card (Magic UI Magic Card,
// React Bits Spotlight Card). Only shows on devices that have a hovering pointer.
export default function Spot({ as = "div", className = "", children, ...rest }) {
  const Tag = as;
  function move(e) {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  }
  return <Tag className={`spot ${className}`} onPointerMove={move} {...rest}>{children}</Tag>;
}
