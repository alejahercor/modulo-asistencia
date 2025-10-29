export default function Alert({ children, type = "info" }) {
  const cls = `alert alert-${type}`;
  return <div className={cls}>{children}</div>;
}
