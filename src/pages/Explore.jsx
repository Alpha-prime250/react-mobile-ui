import { useNavigate } from 'react-router-dom'

function Explore() {
  const navigate = useNavigate()

  return (
    <div className="page">
      <h1 className="heading">
        Signin to your
        <br />
        PopX account
      </h1>

      <p className="sub-text">
        Lorem ipsum dolor sit amet,
        consectetur adipiscing elit,
      </p>
         <div className="input-group">
        <label>Email Address</label>
        <input type="email" placeholder="Enter email address" />
      </div>

      <div className="input-group">
        <label>Password</label>
        <input type="password" placeholder="Enter password" />
      </div>

      <button
        className="secondary-btn"
        style={{ background: '#cbcbcb', color: 'white' }}
        onClick={() => navigate('/account')}
         >
        Login
      </button>
    </div>
  )
}

export default Explore