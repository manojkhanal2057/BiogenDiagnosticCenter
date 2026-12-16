import { pic } from "../../utils/images.js";
export function Photo({
  name,
  alt,
  className = '',
  eager = false
}) {
  return <img src={pic(name)} alt={alt || 'Illustrative laboratory stock photograph'} loading={eager ? 'eager' : 'lazy'} decoding={eager ? 'sync' : 'async'} fetchPriority={eager ? 'high' : 'auto'} className={className} />;
}
