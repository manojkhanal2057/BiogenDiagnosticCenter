import { Link } from "react-router-dom";
export function Btn({
  to,
  children,
  secondary = false,
  white = false,
  ...props
}) {
  const cls = 'btn ' + (secondary ? 'btn-outline ' : white ? 'btn-white ' : 'btn-primary ');
  return to ? <Link className={cls} to={to} {...props}>{children}</Link> : <button className={cls} {...props}>{children}</button>;
}
