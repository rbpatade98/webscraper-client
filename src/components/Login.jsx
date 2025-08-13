import { GoogleLogin } from '@react-oauth/google';
import api from '../api';




export default function Login() {
  const handleSuccess = async (credentialResponse) => {
    try {
      const id_token = credentialResponse.credential;
      const resp = await api.post('/api/auth/google', { id_token });
      localStorage.setItem('APP_TOKEN', resp.data.token);
      localStorage.setItem('APP_USER', JSON.stringify(resp.data.user));
      window.location.href = '/dashboard';
    } catch (err) {
      console.error('Auth failed', err);
      alert('Login failed');
    }
  };

  return (
    <div className="d-flex vh-100 align-items-center justify-content-center">
      <div className="card p-4" style={{ width: 360 }}>
        <h4 className="text-center mb-3">Sign in</h4>
        <GoogleLogin onSuccess={handleSuccess} onError={() => alert('Login failed')} />
      </div>
    </div>
  );
}
