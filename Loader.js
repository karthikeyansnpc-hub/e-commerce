import './Loader.css';

export default function Loader({ text = 'Loading...' }) {
  return (
    <div className="loader-wrap">
      <div className="loader-ring">
        <div></div><div></div><div></div><div></div>
      </div>
      <p className="loader-text">{text}</p>
    </div>
  );
}

export function InlineLoader() {
  return <div className="inline-loader" />;
}
