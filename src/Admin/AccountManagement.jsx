import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  ACCOUNT_STATUSES,
  changeAccountRole,
  changeAccountStatus,
  USER_ROLES,
} from "../redux/userSlice.js";

function AccountManagement() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);
  const currentUser = useSelector((state) => state.user.currentUser);

  const handleRoleChange = (email, role) => {
    dispatch(changeAccountRole({ email, role }));
    toast.success("Account role updated.");
  };

  const handleStatusChange = (email, status) => {
    dispatch(changeAccountStatus({ email, status }));
    toast.success("Account status updated.");
  };

  return (
    <main className="page-shell">
      <section className="directory-heading">
        <div>
          <p className="section-eyebrow">People operations</p>
          <h1>Account management</h1>
          <p>Manage TeamNest account roles and access status.</p>
        </div>
      </section>
      <section className="table-wrap">
        <table className="table table-hover align-middle mb-0">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const isCurrentUser = user.email === currentUser?.email;
              return (
                <tr key={user.email}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <select className="form-select"
                      value={user.role}
                      disabled={isCurrentUser || user.role === "admin"}
                      onChange={(event) =>
                        handleRoleChange(user.email, event.target.value)
                      }
                      aria-label={`Role for ${user.name}`}>
                      {USER_ROLES.map((role) => (
                        <option key={role} value={role}>
                          {role === "admin" ? "Administrator" : "User"}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <select className="form-select"
                      value={user.status}
                      disabled={isCurrentUser || user.role === "admin"}
                      onChange={(event) =>
                        handleStatusChange(user.email, event.target.value)
                      }
                      aria-label={`Status for ${user.name}`}>
                      {ACCOUNT_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default AccountManagement;
