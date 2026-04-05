import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { CreditCard, Heart, Trophy, Target, History, CheckCircle2, Upload, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface Score {
  date: string;
  value: number;
}

const Dashboard = () => {
  const { user, updateUser } = useAuth();
  const [scores, setScores] = useState<Score[]>([
    { date: '2026-03-10', value: 36 },
    { date: '2026-03-05', value: 40 }
  ]);
  const [newScore, setNewScore] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(user?.subscriptionStatus === 'active');
  const [proofUploaded, setProofUploaded] = useState(false);
  
  const handleDeleteScore = (index: number) => {
    setScores(scores.filter((_, i) => i !== index));
    toast('Score deleted.', { icon: '🗑️' });
  };
  const handleAddScore = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(newScore);
    if (!isNaN(val) && val >= 1 && val <= 45) {
      const newScoreObj = { date: new Date().toISOString().split('T')[0], value: val };
      const newScoresList = [newScoreObj, ...scores].slice(0, 5); // keep latest 5
      setScores(newScoresList);
      setNewScore('');
      toast.success('Score saved successfully!');
    } else {
      toast.error('Score must be between 1 and 45');
    }
  };

  const dummySubscribe = () => {
    setIsSubscribed(true);
    updateUser({ subscriptionStatus: 'active' });
    toast.success('Successfully subscribed to Monthly Plan!');
  };

  const handleCancelSubscription = () => {
    setIsSubscribed(false);
    updateUser({ subscriptionStatus: 'inactive' });
    toast('Subscription cancelled.', { icon: 'ℹ️' });
  };

  if (!user) return null;

  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Welcome, {user.name}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Track your performance, see your impact, and manage rewards.</p>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        
        {/* Subscription Status */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card glass">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <CreditCard color="var(--primary)" />
            <h2 style={{ fontSize: '1.25rem' }}>Subscription</h2>
          </div>
          {isSubscribed ? (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)', marginBottom: '1rem' }}>
                <CheckCircle2 size={20} /> <span style={{ fontWeight: 600 }}>Active - Monthly Plan</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '2rem' }}>Next renewal on April 20, 2026</p>
              <button onClick={handleCancelSubscription} className="btn-secondary" style={{ width: '100%', color: 'var(--danger)' }}>Cancel Subscription</button>
            </div>
          ) : (
            <div>
              <div style={{ color: 'var(--danger)', marginBottom: '1rem', fontWeight: 600 }}>Inactive</div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '2rem' }}>
                Subscribe to participate in monthly draws and support your charity.
              </p>
              <button className="btn-primary" style={{ width: '100%' }} onClick={dummySubscribe}>
                Subscribe Now ($20/mo)
              </button>
            </div>
          )}
        </motion.div>

        {/* Charity Impact */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card glass">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Heart color="var(--danger)" />
            <h2 style={{ fontSize: '1.25rem' }}>Your Impact</h2>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            You are directly contributing {user.charityPercentage}% of your subscription to:
          </p>
          <div style={{ background: 'var(--surface-hover)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
            <span style={{ fontWeight: 600, color: 'var(--primary)' }}>Green Earth Golf Initiative</span>
          </div>
          <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Increase Contribution (%)</label>
          <input type="range" min="10" max="100" value={user.charityPercentage} onChange={(e) => updateUser({ charityPercentage: parseInt(e.target.value) })} style={{ width: '100%', marginBottom: '1rem' }} />
        </motion.div>

        {/* Score Entry */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card glass">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Target color="var(--success)" />
            <h2 style={{ fontSize: '1.25rem' }}>Score Entry</h2>
          </div>
          <form onSubmit={handleAddScore} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
            <input 
              type="number" 
              className="input-field" 
              placeholder="Stableford Score (1-45)" 
              value={newScore}
              onChange={e => setNewScore(e.target.value)}
              min="1" max="45" required
              disabled={!isSubscribed}
            />
            <button type="submit" className="btn-primary" disabled={!isSubscribed}>Add</button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            <History size={16} /> <span style={{ fontSize: '0.875rem' }}>Recent Scores (Rolling 5)</span>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {scores.map((s, i) => (
              <li key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'var(--surface-hover)', borderRadius: '8px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>{s.date}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{s.value} pts</span>
                  <button onClick={() => handleDeleteScore(i)} style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center' }} title="Delete Score">
                    <Trash2 size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Winnings Overview */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card glass">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Trophy color="var(--primary)" />
            <h2 style={{ fontSize: '1.25rem' }}>Rewards & Winnings</h2>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ padding: '1rem', background: 'rgba(203, 163, 88, 0.1)', borderRadius: '8px', border: '1px solid rgba(203, 163, 88, 0.2)' }}>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Total Won</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>$450.00</div>
            </div>
            
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Pending Payments</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--surface-hover)', borderRadius: '8px' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>March Draw (3-Match)</div>
                  {proofUploaded ? (
                    <div style={{ fontSize: '0.875rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <CheckCircle2 size={14} /> Proof Verified & Pending Payout
                    </div>
                  ) : (
                    <div style={{ fontSize: '0.875rem', color: 'var(--danger)' }}>Action Required: Upload Proof</div>
                  )}
                </div>
                {!proofUploaded && (
                  <button 
                    onClick={() => {
                        setProofUploaded(true);
                        toast.success('Proof uploaded and submitted for review!');
                    }}
                    className="btn-secondary" 
                    style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                  >
                    <Upload size={14} /> Upload Proof
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
