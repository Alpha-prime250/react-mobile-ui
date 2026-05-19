function Settings() {
  return (
    <div>
      <div className="account-header">Account Settings</div>

      <div className="profile-section">
        <div className="profile-top">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="profile"
          />

          <div className="profile-info">
            <h3>Marry Doe</h3>
            <p>Marry@Email.Com</p>
          </div>
        </div>
           <p className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
          Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
    </div>
  )
}

export default Settings