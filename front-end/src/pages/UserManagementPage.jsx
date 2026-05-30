import { useState } from 'react';
import { Alert } from '../components/ui/Alert';
import { AuthPanel } from '../features/auth/AuthPanel';
import { ProfileSummary } from '../features/users/ProfileSummary';
import { UserEditor } from '../features/users/UserEditor';
import { UserTable } from '../features/users/UserTable';
import { useAuth } from '../hooks/useAuth';
import { useUsers } from '../hooks/useUsers';

const initialStatus = {
  type: 'idle',
  message: 'Login to manage users.',
};

export function UserManagementPage() {
  const auth = useAuth();
  const users = useUsers(auth.token);
  const [selectedUser, setSelectedUser] = useState(null);
  const [status, setStatus] = useState(initialStatus);

  const runAction = async (action, successMessage) => {
    try {
      const result = await action();
      setStatus({ type: 'success', message: successMessage });
      return result;
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
      return null;
    }
  };

  const handleLogin = async (credentials) => {
    const token = await runAction(() => auth.signIn(credentials), 'Logged in successfully.');
    if (token) {
      const user = await users.loadCurrentUser(token);
      setSelectedUser(user);
    }
  };

  const handleRegister = async (payload) => {
    await runAction(() => auth.signUp(payload), 'Account created. Login with that account.');
  };

  const handleLogout = () => {
    auth.signOut();
    users.setCurrentUser(null);
    users.setUsers([]);
    setSelectedUser(null);
    setStatus({ type: 'success', message: 'Logged out.' });
  };

  const handleUseCurrent = async () => {
    const user = await runAction(() => users.loadCurrentUser(), 'Current user loaded.');
    if (user) {
      setSelectedUser(user);
    }
  };

  const handleRefreshUsers = async () => {
    await runAction(() => users.loadUsers(), 'Users loaded.');
  };

  const handleSaveUser = async (payload) => {
    const data = await runAction(() => users.saveUser(payload), 'User updated.');
    if (data?.user) {
      setSelectedUser(data.user);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
      <aside className="grid content-start gap-6">
        <AuthPanel
          isAuthenticated={auth.isAuthenticated}
          token={auth.token}
          loading={users.loading}
          onLogin={handleLogin}
          onRegister={handleRegister}
          onLogout={handleLogout}
        />
        <ProfileSummary user={users.currentUser} />
      </aside>

      <section className="grid content-start gap-6">
        <Alert status={status} />

        <div className="grid gap-6 xl:grid-cols-[minmax(340px,420px)_minmax(0,1fr)]">
          <UserEditor
            key={(selectedUser || users.currentUser)?._id || 'new-user-editor'}
            selectedUser={selectedUser || users.currentUser}
            loading={users.loading}
            disabled={!auth.isAuthenticated}
            onSave={handleSaveUser}
            onUseCurrent={handleUseCurrent}
          />
          <UserTable
            users={users.users}
            loading={users.loading}
            disabled={!auth.isAuthenticated}
            onRefresh={handleRefreshUsers}
            onSelect={setSelectedUser}
          />
        </div>
      </section>
    </div>
  );
}
