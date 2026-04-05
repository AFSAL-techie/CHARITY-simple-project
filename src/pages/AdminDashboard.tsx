import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Gift, Activity, Heart, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 80px)' }}>
      {/* Sidebar */}
      <div style={{ width: '250px', background: 'var(--surface)', borderRight: '1px solid var(--border)', padding: '2rem 1rem' }}>
        <h2 style={{ fontSize: '0.875rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '1px', marginBottom: '1.5rem', paddingLeft: '1rem' }}>
          Admin Panel
        </h2>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {[
            { id: 'overview', label: 'Overview', icon: <Activity size={18} /> },
            { id: 'users', label: 'Users', icon: <Users size={18} /> },
            { id: 'draws', label: 'Monthly Draws', icon: <Gift size={18} /> },
            { id: 'charities', label: 'Charities', icon: <Heart size={18} /> },
            { id: 'verification', label: 'Verification', icon: <ShieldAlert size={18} /> },
          ].map(tab => (
            <li key={tab.id}>
              <button 
                onClick={() => setActiveTab(tab.id)}
                style={{
                  width: '100%',
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  background: activeTab === tab.id ? 'var(--primary)' : 'transparent',
                  color: activeTab === tab.id ? '#000' : 'var(--text-secondary)',
                  fontWeight: activeTab === tab.id ? 600 : 400,
                  transition: 'background 0.2s'
                }}
              >
                {tab.icon} {tab.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '3rem' }}>
        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Platform Overview</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
              <div className="card glass">
                <div style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Total Active Users</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>2,450</div>
              </div>
              <div className="card glass">
                <div style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Total Prize Pool (YTD)</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)' }}>$85,420</div>
              </div>
              <div className="card glass">
                <div style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Charity Allocated</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--success)' }}>$34,180</div>
              </div>
            </div>
            
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Recent Verification Requests</h2>
            <div className="card glass" style={{ padding: 0 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>User</th>
                    <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Draw Month</th>
                    <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Match Tier</th>
                    <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Status</th>
                    <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '1rem' }}>michael.scott@example.com</td>
                    <td style={{ padding: '1rem' }}>March 2026</td>
                    <td style={{ padding: '1rem' }}>4-Match</td>
                    <td style={{ padding: '1rem' }}><span style={{ color: 'var(--danger)', fontSize: '0.875rem' }}>Pending Proof</span></td>
                    <td style={{ padding: '1rem' }}><button onClick={() => toast.success('Proof verified and payout dispatched!')} className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Review</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {activeTab === 'users' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h1 style={{ fontSize: '2rem' }}>Manage Users</h1>
              <button onClick={() => toast.success('Invite sent successfully!')} className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Invite User</button>
            </div>
            
            <div className="card glass" style={{ padding: 0, overflow: 'x-auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Name</th>
                    <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Email</th>
                    <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Subscription Status</th>
                    <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'John Doe', email: 'john@example.com', sub: 'Active' },
                    { name: 'Jane Smith', email: 'jane@example.com', sub: 'Inactive' },
                  ].map((u, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '1rem', fontWeight: 500 }}>{u.name}</td>
                      <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{u.email}</td>
                      <td style={{ padding: '1rem' }}>
                         <span style={{ color: u.sub === 'Active' ? 'var(--success)' : 'var(--danger)', fontSize: '0.875rem', fontWeight: 600 }}>{u.sub}</span>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <button onClick={() => toast('Opening user edit modal...')} className="btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}>Edit User</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {activeTab === 'charities' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h1 style={{ fontSize: '2rem' }}>Charity Management</h1>
              <button onClick={() => toast('Opening charity creation form...')} className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>+ Add Charity</button>
            </div>
            
            <div className="card glass">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--surface-hover)', borderRadius: '8px', marginBottom: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Green Earth Golf Initiative</h3>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Restoring natural habitats around golf courses worldwide.</div>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button onClick={() => toast('Opening charity edit form...')} className="btn-secondary" style={{ padding: '0.5rem 1rem' }}>Edit Listing</button>
                  <button onClick={() => toast.success('Charity deactivated successfully!')} className="btn-secondary" style={{ padding: '0.5rem 1rem', color: 'var(--danger)', borderColor: 'var(--danger)' }}>Deactivate</button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'draws' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Monthly Draws Engine</h1>
            <div className="card glass" style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Simulate Draw (April 2026)</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Run an algorithm-based simulation to see projected pool split based on current active subscribers and scores.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={() => toast('Simulation complete. Projected 5-Match winners: 0', { icon: '🎲' })} className="btn-secondary">Run Random Simulation</button>
                <button onClick={() => toast.success('Simulation complete. Projected 5-Match winners: 2')} className="btn-primary">Run Algorithmic Simulation</button>
              </div>
            </div>
            
            <div className="card glass" style={{ borderLeft: '4px solid var(--danger)' }}>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--danger)' }}>Publish Official Draw</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Publishing is permanent and will notify all users of the results. Jackpot will roll over if no 5-match.
              </p>
              <button onClick={() => toast.success('Official Draw Published! Notifications sent.')} className="btn-secondary" style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}>Publish Draw</button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
