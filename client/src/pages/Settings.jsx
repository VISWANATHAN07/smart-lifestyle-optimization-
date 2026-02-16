import { useAuth } from '../context/AuthContext';

const Settings = () => {
    const { user, logout } = useAuth();

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-400 to-gray-200 bg-clip-text text-transparent">
                Settings
            </h1>

            <div className="glass p-6 rounded-2xl space-y-6">
                <div>
                    <h3 className="text-lg font-bold mb-2">Account</h3>
                    <p className="text-muted-foreground">Logged in as: <span className="text-foreground font-medium">{user?.email}</span></p>
                    <p className="text-muted-foreground">Username: <span className="text-foreground font-medium">{user?.username}</span></p>
                </div>

                <div className="pt-4 border-t border-border">
                    <h3 className="text-lg font-bold mb-2">Preferences</h3>
                    <div className="flex items-center justify-between py-2">
                        <span>Dark Mode</span>
                        <span className="text-sm text-muted-foreground">Managed by system/OS</span>
                    </div>
                </div>

                <div className="pt-4 border-t border-border">
                    <button
                        onClick={logout}
                        className="px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:opacity-90"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
