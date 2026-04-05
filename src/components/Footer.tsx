import { Heart, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ 
      background: 'var(--surface)', 
      borderTop: '1px solid var(--border)',
      padding: '4rem 2rem',
      marginTop: 'auto'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '4rem', justifyContent: 'space-between' }}>
        
        {/* Brand */}
        <div style={{ flex: '1 1 300px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div style={{
              background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              padding: '0.5rem',
              borderRadius: '8px',
              display: 'flex',
            }}>
              <Heart size={20} color="#000" />
            </div>
            <span style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.5px' }}>
              Impact<span style={{ color: 'var(--primary)' }}>Swing</span>
            </span>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Transforming the game of golf into a continuous cycle of charitable giving. Play your game, make your impact, win together.
          </p>
        </div>

        {/* Links */}
        <div style={{ flex: '1 1 200px', display: 'flex', gap: '4rem' }}>
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Platform</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>How it Works</a></li>
              <li><a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Monthly Draws</a></li>
              <li><a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Charity Partners</a></li>
              <li><a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Support</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Help Center</a></li>
              <li><a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Terms of Service</a></li>
              <li><a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Privacy Policy</a></li>
            </ul>
          </div>
        </div>

      </div>

      <div style={{ 
        maxWidth: '1200px', margin: '4rem auto 0', 
        paddingTop: '2rem', borderTop: '1px solid var(--border)',
        display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem'
      }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          &copy; {new Date().getFullYear()} ImpactSwing Platform. All rights reserved.
        </p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Globe size={14} /> Assignment project specification provided by Digital Heroes
        </p>
      </div>
    </footer>
  );
};

export default Footer;
