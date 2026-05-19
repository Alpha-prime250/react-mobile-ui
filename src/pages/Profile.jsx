import { useNavigate } from 'react-router-dom'

function Profile() {
  const navigate = useNavigate()

  return (
    <div className="page" style={{ position: 'relative', minHeight: '100%' }}>
      <h1 className="heading">
        Create your
        <br />
        PopX account
      </h1>

      <div className="input-group">
        <label>Full Name*</label>
        <input type="text" placeholder="Marry Doe" />
      </div>
            <div className="input-group">
        <label>Phone number*</label>
        <input type="text" placeholder="Marry Doe" />
      </div>

      <div className="input-group">
        <label>Email address*</label>
        <input type="email" placeholder="Marry Doe" />
      </div>

      <div className="input-group">
        <label>Password *</label>
        <input type="password" placeholder="Marry Doe" />
      </div>

      <div className="input-group">
        <label>Company name</label>
        <input type="text" placeholder="Marry Doe" />
      </div>
        <div className="radio-group">
        <p>Are you an Agency?*</p>

        <div className="radio-options">
          <label>
            <input type="radio" name="agency" checked readOnly /> Yes
          </label>

          <label>
            <input type="radio" name="agency" /> No
          </label>
        </div>
      </div>
            <div className="bottom-home">
        <button
          className="primary-btn"
          onClick={() => navigate('/account')}
        >
          Create Account
        </button>
      </div>
    </div>
  )
}

export default Profile