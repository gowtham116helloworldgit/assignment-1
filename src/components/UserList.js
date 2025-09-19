import React from 'react';
import UserCard from './UserCard';

function UserList({ users }) {
  return (
    <div className="row">
      {users.map((user) => (
        <div key={user.id} className="col-md-4 mb-4 d-flex">
          <UserCard user={user} />
        </div>
      ))}
    </div>
  );
}

export default UserList;
