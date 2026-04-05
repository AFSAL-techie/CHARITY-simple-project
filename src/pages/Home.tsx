import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Trophy, Target, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{ 
        padding: '8rem 2rem', 
        textAlign: 'center',
        background: 'radial-gradient(circle at 10% 20%, rgba(203, 163, 88, 0.15) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(31, 157, 85, 0.15) 0%, transparent 40%)'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: '800px', margin: '0 auto' }}
        >
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            background: 'rgba(31, 157, 85, 0.1)',
            color: 'var(--success)',
            padding: '0.5rem 1rem',
            borderRadius: '2rem',
            marginBottom: '2rem',
            fontWeight: 500,
            fontSize: '0.875rem'
          }}>
            <Heart size={16} /> Making a difference, one swing at a time.
          </div>
          
          <h1 style={{ 
            fontSize: '4rem', 
            lineHeight: 1.1, 
            letterSpacing: '-1.5px',
            marginBottom: '1.5rem',
            fontWeight: 700 
          }}>
            Turn your passion into <span style={{ color: 'var(--primary)' }}>Purpose.</span>
          </h1>
          
          <p style={{ 
            fontSize: '1.25rem', 
            color: 'var(--text-secondary)',
            marginBottom: '3rem',
            maxWidth: '600px',
            margin: '0 auto 3rem auto'
          }}>
            Join the exclusive platform where your golf scores drive real-world impact. Support vetted charities, track your performance, and win monthly premium rewards.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/login" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
              Start Your Impact <ArrowRight size={20} />
            </Link>
            <Link to="/charities" className="btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
              Explore Charities
            </Link>
          </div>
        </motion.div>
      </section>

      {/* How it works */}
      <section style={{ padding: '6rem 2rem', background: 'var(--surface)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '4rem' }}>How It Works</h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {[
              { icon: <Target size={32} color="var(--primary)" />, title: 'Record Scores', desc: 'Enter your latest 5 Stableford scores. No matter your handicap, you participate equally.' },
              { icon: <Heart size={32} color="var(--danger)" />, title: 'Support Charity', desc: 'A minimum of 10% of your subscription goes directly to the charity of your choice.' },
              { icon: <Trophy size={32} color="var(--success)" />, title: 'Win Monthly', desc: 'Participate in our algorithmic monthly draws. Match your scores to win massive prize pools.' },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="card"
                style={{ textAlign: 'center', padding: '3rem 2rem' }}
              >
                <div style={{ 
                  background: 'rgba(255,255,255,0.05)', 
                  width: '80px', height: '80px', 
                  borderRadius: '50%', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 1.5rem auto'
                }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
