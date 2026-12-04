// Marks children to move against the cursor at depth z; the nearest reactive Atmosphere writes the transform
export default function Depth({ z = 1, tilt = false, className = '', children }) {
  return (
    <div className={`depth ${className}`.trim()} data-depth={z} data-tilt={tilt ? '' : undefined}>
      {children}
    </div>
  );
}
