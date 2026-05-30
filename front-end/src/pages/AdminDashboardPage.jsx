import { useMemo, useState } from 'react';
import { AppLayout } from '../components/layout/AppLayout';
import { ResourceForm } from '../components/crud/ResourceForm';
import { ResourceTable } from '../components/crud/ResourceTable';
import { Alert } from '../components/ui/Alert';
import { AuthPanel } from '../features/auth/AuthPanel';
import { DashboardOverview } from '../features/dashboard/DashboardOverview';
import { ProfileSummary } from '../features/users/ProfileSummary';
import { UserEditor } from '../features/users/UserEditor';
import { UserTable } from '../features/users/UserTable';
import { resources } from '../config/resources';
import { useAuth } from '../hooks/useAuth';
import { useResource } from '../hooks/useResource';
import { useUsers } from '../hooks/useUsers';

const navigation = [
  { key: 'overview', label: 'Overview', icon: 'bi-grid-1x2' },
  ...Object.entries(resources).map(([key, config]) => ({
    key,
    label: config.label,
    icon: config.icon,
  })),
  { key: 'users', label: 'Users', icon: 'bi-person-gear' },
];

const statusIdle = {
  type: 'idle',
  message: 'Sign in to manage the guesthouse.',
};

export function AdminDashboardPage() {
  const auth = useAuth();
  const users = useUsers(auth.token);
  const [activePage, setActivePage] = useState('overview');
  const [status, setStatus] = useState(statusIdle);
  const [selectedResourceItem, setSelectedResourceItem] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  const rooms = useResource(auth.token, resources.rooms);
  const customers = useResource(auth.token, resources.customers);
  const revenues = useResource(auth.token, resources.revenues);
  const expenses = useResource(auth.token, resources.expenses);
  const payments = useResource(auth.token, resources.payments);

  const resourceHooks = {
    rooms,
    customers,
    revenues,
    expenses,
    payments,
  };

  const stats = useMemo(() => {
    const sum = (items, key) => items.reduce((total, item) => total + Number(item[key] || 0), 0);

    return {
      roomCount: rooms.items.length,
      customerCount: customers.items.length,
      revenueTotal: sum(revenues.items, 'amount'),
      expenseTotal: sum(expenses.items, 'amount'),
      paymentTotal: sum(payments.items, 'amount'),
    };
  }, [customers.items, expenses.items, payments.items, revenues.items, rooms.items]);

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

  const loadOverview = async () => {
    await Promise.all([
      rooms.loadItems(),
      customers.loadItems(),
      revenues.loadItems(),
      expenses.loadItems(),
      payments.loadItems(),
    ]);
  };

  const handleLogin = async (credentials) => {
    const token = await runAction(() => auth.signIn(credentials), 'Logged in successfully.');
    if (!token) {
      return;
    }

    const user = await users.loadCurrentUser(token);
    setSelectedUser(user);
    await loadOverview();
  };

  const handleRegister = async (payload) => {
    return runAction(() => auth.signUp(payload), 'Account created. Login with that account.');
  };

  const handleLogout = () => {
    auth.signOut();
    users.setCurrentUser(null);
    users.setUsers([]);
    setSelectedUser(null);
    setSelectedResourceItem(null);
    setStatus({ type: 'success', message: 'Logged out.' });
  };

  const handleNavigate = async (page) => {
    setActivePage(page);
    setSelectedResourceItem(null);

    if (!auth.isAuthenticated) {
      return;
    }

    if (page === 'overview') {
      await runAction(loadOverview, 'Dashboard refreshed.');
      return;
    }

    if (page === 'users') {
      await runAction(() => users.loadUsers(), 'Users loaded.');
      return;
    }

    await runAction(() => resourceHooks[page].loadItems(), `${resources[page].label} loaded.`);
  };

  const renderContent = () => {
    if (!auth.isAuthenticated) {
      return (
        <div className="mx-auto grid max-w-xl gap-6">
          <Alert status={status} />
          <AuthPanel
            isAuthenticated={auth.isAuthenticated}
            token={auth.token}
            loading={users.loading}
            onLogin={handleLogin}
            onRegister={handleRegister}
            onLogout={handleLogout}
          />
        </div>
      );
    }

    if (activePage === 'overview') {
      return (
        <div className="grid gap-6">
          <Alert status={status} />
          <DashboardOverview stats={stats} />
          <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
            <ProfileSummary user={users.currentUser} />
            <ResourceTable
              config={resources.rooms}
              items={rooms.items}
              loading={rooms.loading}
              disabled={!auth.isAuthenticated}
              onRefresh={() => runAction(() => rooms.loadItems(), 'Rooms loaded.')}
              onEdit={(item) => {
                setActivePage('rooms');
                setSelectedResourceItem(item);
              }}
              onDelete={(item) => runAction(() => rooms.removeItem(item), 'Room deleted.')}
            />
          </div>
        </div>
      );
    }

    if (activePage === 'users') {
      return (
        <div className="grid gap-6">
          <Alert status={status} />
          <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
            <UserEditor
              key={(selectedUser || users.currentUser)?._id || 'admin-user-editor'}
              selectedUser={selectedUser || users.currentUser}
              loading={users.loading}
              disabled={!auth.isAuthenticated}
              onUseCurrent={() =>
                runAction(async () => {
                  const user = await users.loadCurrentUser();
                  setSelectedUser(user);
                  return user;
                }, 'Current user loaded.')
              }
              onSave={(payload) =>
                runAction(async () => {
                  const data = await users.saveUser(payload);
                  setSelectedUser(data.user);
                  return data;
                }, 'User updated.')
              }
            />
            <UserTable
              users={users.users}
              loading={users.loading}
              disabled={!auth.isAuthenticated}
              onRefresh={() => runAction(() => users.loadUsers(), 'Users loaded.')}
              onSelect={setSelectedUser}
            />
          </div>
        </div>
      );
    }

    const config = resources[activePage];
    const resource = resourceHooks[activePage];

    return (
      <div className="grid gap-6">
        <Alert status={status} />
        <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <ResourceForm
            key={`${activePage}-${selectedResourceItem?._id || selectedResourceItem?.[config.idField] || 'new'}`}
            config={config}
            selectedItem={selectedResourceItem}
            loading={resource.loading}
            disabled={!auth.isAuthenticated}
            onClear={() => setSelectedResourceItem(null)}
            onSave={(payload) =>
              runAction(async () => {
                const saved = await resource.saveItem(payload);
                setSelectedResourceItem(null);
                return saved;
              }, `${config.label} saved.`)
            }
          />
          <ResourceTable
            config={config}
            items={resource.items}
            loading={resource.loading}
            disabled={!auth.isAuthenticated}
            onRefresh={() => runAction(() => resource.loadItems(), `${config.label} loaded.`)}
            onEdit={setSelectedResourceItem}
            onDelete={(item) => runAction(() => resource.removeItem(item), `${config.label} deleted.`)}
          />
        </div>
      </div>
    );
  };

  return (
    <AppLayout
      navigation={navigation}
      activePage={activePage}
      onNavigate={handleNavigate}
      user={users.currentUser}
      onLogout={auth.isAuthenticated ? handleLogout : null}
    >
      {renderContent()}
    </AppLayout>
  );
}
