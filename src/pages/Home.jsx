import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="page" style={{ position: 'relative', height: '100%' }}>
      <div className="bottom-home">
        <h1 className="heading">Welcome to PopX</h1>

        <p className="sub-text">
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit,
        </p>

        <button
          className="primary-btn"
          onClick={() => navigate('/register')}
        >
          Create Account
        </button>
   <button
          className="secondary-btn"
          onClick={() => navigate('/login')}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  )
}

export default Home