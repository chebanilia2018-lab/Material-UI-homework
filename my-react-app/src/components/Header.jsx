export default function Header({ title }) {
  return (
    <div style={{
      background: '#141414',
      color: '#fff',
      padding: '20px',
      textAlign: 'center',
      fontSize: '22px',
      fontWeight: '600'
    }}>
      {title}
    </div>
  );
}