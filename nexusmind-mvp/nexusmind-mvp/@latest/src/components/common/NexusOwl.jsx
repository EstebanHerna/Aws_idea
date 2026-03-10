import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';
import './NexusOwl.css';

const NexusOwl = ({ state = 'focused', size = 'medium', className = '', onClick }) => {
  const { theme } = useStore();
  
  // Si el tema es claro, el búho se duerme
  const actualState = theme === 'light' ? 'resting' : state;
  const sizes = {
    small: 32,
    medium: 48,
    large: 80,
    xlarge: 120
  };

  const dimension = sizes[size] || sizes.medium;

  // Animation variants based on state
  const variants = {
    focused: {
      scale: [1, 1.05, 1],
      rotate: [0, 1, -1, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    resting: {
      y: [0, -5, 0],
      scale: [1, 0.98, 1],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    celebrating: {
      rotate: [0, -15, 15, -15, 15, 0],
      scale: [1, 1.2, 1.1, 1.2, 1],
      y: [0, -10, -5, -10, 0],
      transition: {
        duration: 0.8,
        repeat: 3,
        ease: "easeInOut"
      }
    },
    thinking: {
      rotate: [0, 8, -8, 5, -5, 0],
      scale: [1, 1.02, 0.98, 1.02, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    excited: {
      y: [0, -15, -5, -15, 0],
      scale: [1, 1.15, 1.05, 1.15, 1],
      rotate: [0, 5, -5, 5, 0],
      transition: {
        duration: 0.6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    working: {
      rotate: [0, -5, 5, -3, 3, 0],
      x: [0, 2, -2, 1, -1, 0],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    sleeping: {
      scale: [1, 0.95, 1],
      rotate: [0, -2, 2, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    happy: {
      y: [0, -8, 0, -5, 0],
      scale: [1, 1.1, 1, 1.05, 1],
      rotate: [0, 3, -3, 2, 0],
      transition: {
        duration: 1,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    alert: {
      scale: [1, 1.08, 1.02, 1.08, 1],
      y: [0, -3, 0, -2, 0],
      transition: {
        duration: 0.8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.div
      className={`nexus-owl ${className}`}
      variants={variants}
      animate={actualState}
      style={{ width: dimension, height: dimension, cursor: onClick ? 'pointer' : 'default' }}
      onClick={onClick}
      whileHover={onClick ? { scale: 1.1 } : {}}
      whileTap={onClick ? { scale: 0.95 } : {}}
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="owl-svg"
      >
        {/* Owl Body */}
        <ellipse
          cx="50"
          cy="60"
          rx="30"
          ry="35"
          fill="url(#owlGradient)"
          className="owl-body"
        />
        
        {/* Owl Head */}
        <circle
          cx="50"
          cy="35"
          r="25"
          fill="url(#owlGradient)"
          className="owl-head"
        />
        
        {/* Ear Tufts */}
        <path
          d="M 30 15 Q 25 5 30 10"
          stroke="url(#owlGradient)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          className="owl-ear"
        />
        <path
          d="M 70 15 Q 75 5 70 10"
          stroke="url(#owlGradient)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          className="owl-ear"
        />
        
        {/* Eyes Background */}
        <circle cx="42" cy="35" r="10" fill="white" className="eye-bg" />
        <circle cx="58" cy="35" r="10" fill="white" className="eye-bg" />
        
        {/* Eyes - Different based on state */}
        {actualState === 'resting' ? (
          <>
            <line x1="37" y1="35" x2="47" y2="35" stroke="#1a1f35" strokeWidth="2" strokeLinecap="round" />
            <line x1="53" y1="35" x2="63" y2="35" stroke="#1a1f35" strokeWidth="2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="42" cy="35" r="5" fill="#1a1f35" className="pupil">
              <animate
                attributeName="cy"
                values="35;36;35"
                dur="3s"
                repeatCount="indefinite"
              />
            </circle>
            <circle cx="58" cy="35" r="5" fill="#1a1f35" className="pupil">
              <animate
                attributeName="cy"
                values="35;36;35"
                dur="3s"
                repeatCount="indefinite"
              />
            </circle>
            {/* Eye shine */}
            <circle cx="44" cy="33" r="2" fill="white" opacity="0.8" />
            <circle cx="60" cy="33" r="2" fill="white" opacity="0.8" />
          </>
        )}
        
        {/* Beak */}
        <path
          d="M 50 42 L 47 48 L 53 48 Z"
          fill="#f59e0b"
          className="beak"
        />
        
        {/* Wings */}
        <ellipse
          cx="25"
          cy="65"
          rx="8"
          ry="15"
          fill="url(#wingGradient)"
          className="wing"
          opacity="0.8"
        />
        <ellipse
          cx="75"
          cy="65"
          rx="8"
          ry="15"
          fill="url(#wingGradient)"
          className="wing"
          opacity="0.8"
        />
        
        {/* Feet */}
        <path
          d="M 40 90 L 38 95 M 40 90 L 42 95 M 40 90 L 40 95"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 60 90 L 58 95 M 60 90 L 62 95 M 60 90 L 60 95"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeLinecap="round"
        />
        
        {/* Gradients */}
        <defs>
          <linearGradient id="owlGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="wingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
};

export default NexusOwl;
