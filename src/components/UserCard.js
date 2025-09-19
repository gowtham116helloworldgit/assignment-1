import React from 'react';

function UserCard({ user }) {
  // New DiceBear API (avoid outdated endpoint)
  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
    user.username
  )}&mood=happy`;

  return (
    <div className="card user-card shadow-sm w-100 h-100">
      <div className="avatar-wrapper">
        <img src={avatarUrl} alt={user.username} className="avatar" />
      </div>
      <div className="card-body">
        <h5 className="card-title text-center">{user.name}</h5>

        <p className="card-text">
          <strong>Email:</strong>{' '}
          <a href={`mailto:${user.email}`}>{user.email}</a>
        </p>

        <p className="card-text">
          <strong>Phone:</strong> {user.phone}
        </p>

        <p className="card-text">
          <strong>Website:</strong>{' '}
          <a href={`http://${user.website}`} target="_blank" rel="noreferrer">
            {user.website}
          </a>
        </p>

        <p className="card-text">
          <strong>Address:</strong> {user.address.street}, {user.address.suite},{' '}
          {user.address.city} - {user.address.zipcode}
        </p>

        <p className="card-text">
          <strong>Company:</strong> {user.company.name}
        </p>
      </div>
    </div>
  );
}

export default UserCard;
