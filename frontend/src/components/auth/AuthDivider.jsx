import './AuthDivider.css';

function AuthDivider({ label = 'or continue with email' }) {
  return (
    <div className="st-auth-divider" role="separator">
      <span>{label}</span>
    </div>
  );
}

export default AuthDivider;
