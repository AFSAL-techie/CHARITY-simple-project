import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Heart, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export const dummyCharities = [
  {
    id: '1',
    name: 'Green Earth Golf Initiative',
    description: 'Restoring natural habitats around golf courses worldwide and promoting sustainable course management.',
    location: 'Global',
    category: 'Environment',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80',
    raised: 45000,
  },
  {
    id: '2',
    name: 'Youth Swing Foundation',
    description: 'Providing inner-city youth with access to golf equipment, mentorship, and educational scholarships.',
    location: 'North America',
    category: 'Youth',
    image: 'https://images.unsplash.com/photo-1587370845348-1123e42ea2d6?w=800&q=80',
    raised: 82000,
  },
  {
    id: '3',
    name: 'Veterans on the Green',
    description: 'Using golf as a therapeutic tool for veterans recovering from physical and mental trauma.',
    location: 'USA',
    category: 'Health',
    image: 'https://images.unsplash.com/photo-1594470117722-de4b9a02ebed?w=800&q=80',
    raised: 120500,
  }
];

const CharityList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { user, updateUser } = useAuth();

  const filteredCharities = dummyCharities.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '6rem 2rem', minHeight: '100vh', maxWidth: '1200px', margin: '0 auto' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Our Partner Charities</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
            Every subscription helps support these verified organizations. Choose a charity to dedicate your percentage.
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4rem' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '500px' }}>
            <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input 
              type="text" 
              className="input-field glass"
              placeholder="Search charities by name or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '3rem', paddingRight: '1rem', fontSize: '1rem', borderRadius: '2rem' }}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
          {filteredCharities.map((charity, index) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              key={charity.id}
              className="card glass"
              style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ height: '200px', width: '100%', backgroundImage: `url(${charity.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
              <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <span style={{ background: 'var(--surface-hover)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600 }}>
                    {charity.category}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    <MapPin size={14} /> {charity.location}
                  </div>
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{charity.name}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', flex: 1 }}>{charity.description}</p>
                
                <div style={{ marginTop: 'auto' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Raised via ImpactSwing</span>
                    <span style={{ fontWeight: 600, color: 'var(--success)' }}>${charity.raised.toLocaleString()}</span>
                  </div>
                  <button 
                    onClick={() => {
                        if (user) {
                            updateUser({ charityId: charity.id });
                            toast.success(`You are now supporting ${charity.name}!`);
                        } else {
                            toast('Please sign in to support a charity.', { icon: '🔒' });
                        }
                    }}
                    className="btn-secondary" 
                    style={{ 
                        width: '100%', display: 'flex', justifyContent: 'center', gap: '0.5rem',
                        borderColor: user?.charityId === charity.id ? 'var(--success)' : ''
                    }}
                  >
                    {user?.charityId === charity.id ? (
                        <><Check size={18} color="var(--success)" /> Currently Supporting</>
                    ) : (
                        <><Heart size={18} color="var(--danger)" /> Support This Charity</>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default CharityList;
