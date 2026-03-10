import { X, Sparkles, TrendingUp, Users, Zap, DollarSign } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './PremiumModal.css';

const PremiumModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        className="premium-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div 
          className="premium-modal"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose}>
            <X size={24} />
          </button>

          <div className="modal-header">
            <Sparkles size={40} />
            <h2>Daily Life Enhancement Track</h2>
            <p className="modal-subtitle">NexusMind Premium Features</p>
          </div>

          <div className="modal-content">
            {/* Project Description */}
            <section className="modal-section">
              <h3>🧠 Project Description</h3>
              <p>
                NexusMind is a personal cognitive load balancer designed to combat digital cognitive overload 
                by serving as an adaptive interface between users and their fragmented digital workflows. 
                It proactively synthesizes information from key productivity tools to reduce mental switching 
                costs and increase deep work time. As generative AI increases information velocity rather than 
                reducing it, NexusMind addresses the emerging gap between content generation and human cognitive capacity.
              </p>
            </section>

            {/* MVP Focus */}
            <section className="modal-section">
              <h3>🎯 MVP Focus (Semifinals Build)</h3>
              <p>
                Single-user implementation integrating Google Calendar and Gmail to deliver automated Meeting Prep 
                synthesis. The MVP intentionally excludes team collaboration, long-term memory, and multi-agent 
                learning to validate the core hypothesis: proactive contextual synthesis reduces pre-meeting 
                cognitive load and app-switching behavior.
              </p>
            </section>

            {/* Differentiation */}
            <section className="modal-section highlight-section">
              <h3>⚡ Differentiation vs Copilots</h3>
              <p>
                While copilots react to explicit prompts, NexusMind proactively identifies cognitive friction 
                points through behavioral pattern analysis and temporal context, delivering pre-emptive synthesis 
                before the user realizes they need it. It is not an assistant, but a cognitive interface layer 
                that optimizes how information reaches human attention.
              </p>
            </section>

            {/* Kiro Implementation */}
            <section className="modal-section">
              <h3>🤖 Kiro Implementation</h3>
              <p>
                Kiro will be central to developing the contextual reasoning workflows, specifically: 
                1) Pattern recognition algorithms for identifying cognitive friction points, 
                2) Synthesis templates for different interaction modes, and 
                3) The prioritization engine that determines optimal information delivery timing. 
                We'll use Kiro's agentic IDE to rapidly prototype, validate, and iterate on reasoning workflows, 
                ensuring correctness, explainability, and cost efficiency within AWS Free Tier constraints.
              </p>
            </section>

            {/* AWS Services */}
            <section className="modal-section">
              <h3>☁️ AWS Services (MVP Focus)</h3>
              <ul className="services-list">
                <li>Amazon Bedrock (Claude 3 Haiku for cost-efficient processing)</li>
                <li>AWS Step Functions + Lambda (serverless orchestration)</li>
                <li>Amazon DynamoDB (user session data and preferences)</li>
                <li>Amazon S3 + CloudFront (static frontend hosting)</li>
                <li>AWS Amplify (rapid UI development)</li>
                <li>Amazon EventBridge (time-based triggers for proactive delivery)</li>
              </ul>
            </section>

            {/* Market Impact */}
            <section className="modal-section">
              <h3>📈 Market Impact</h3>
              <p>
                Target market: 50M knowledge workers experiencing digital overload, with direct impact on 
                measurable productivity metrics. Business model: Freemium (individual free tier) → Team/Enterprise 
                subscriptions. Validation: Stanford research shows 'attention fragmentation' costs $600B annually 
                in lost productivity. Year 1 goal: 5K active users validating core hypothesis; Year 2: Team 
                collaboration features and enterprise integration.
              </p>
            </section>

            {/* Key Metrics */}
            <section className="modal-section metrics-section">
              <h3>📊 Key Metrics for Validation</h3>
              <div className="metrics-grid-modal">
                <div className="metric-item-modal">
                  <TrendingUp size={24} />
                  <span>≥40% reduction in app-switching pre-critical meetings</span>
                </div>
                <div className="metric-item-modal">
                  <Zap size={24} />
                  <span>Decrease in simultaneous open applications</span>
                </div>
                <div className="metric-item-modal">
                  <Users size={24} />
                  <span>Improved perceived control (UX survey scores)</span>
                </div>
                <div className="metric-item-modal">
                  <Sparkles size={24} />
                  <span>Measurable reduction in digital stress indicators</span>
                </div>
              </div>
            </section>

            {/* Revenue Model */}
            <section className="modal-section revenue-section">
              <h3>💰 Revenue Model & ROI Analysis</h3>
              
              <div className="revenue-assumptions">
                <h4>Assumptions:</h4>
                <ul>
                  <li>Companies with employees earning USD $50,000/year average salary</li>
                  <li>2,000 hours of work annually</li>
                  <li>Loss due to cognitive overload: 20%</li>
                  <li>Recoverable time as MVP solver: 5-8%</li>
                </ul>
              </div>

              <div className="roi-calculation">
                <h4>Individual ROI:</h4>
                <div className="calc-row">
                  <span>5% of 2,000 hours = 100 hours/year</span>
                </div>
                <div className="calc-row">
                  <span>Cost per hour ≈ USD $25</span>
                </div>
                <div className="calc-row highlight">
                  <DollarSign size={20} />
                  <span>Value recovered per user/year ≈ USD $2,500</span>
                </div>
                <div className="calc-row pricing">
                  <span>Individual ROI: $10-20/month</span>
                </div>
              </div>

              <div className="roi-calculation">
                <h4>Enterprise ROI (100 employees):</h4>
                <div className="calc-row">
                  <span>Value recovered per employee: USD $2,500/year</span>
                </div>
                <div className="calc-row highlight">
                  <DollarSign size={20} />
                  <span>Total value: USD $250,000/year</span>
                </div>
              </div>

              <div className="benefits-list">
                <h4>Measurable Benefits:</h4>
                <ul>
                  <li>✅ Reduction in digital stress</li>
                  <li>✅ Lower cognitive fatigue</li>
                  <li>✅ Better meeting preparation</li>
                  <li>✅ Less anxiety about missing information</li>
                  <li>✅ Fewer simultaneous open apps</li>
                  <li>✅ Fewer manually processed notifications</li>
                  <li>✅ Greater perceived control (UX surveys)</li>
                </ul>
              </div>
            </section>

            {/* Post-MVP Vision */}
            <section className="modal-section vision-section">
              <h3>🚀 Post-MVP Vision</h3>
              <p>
                Multi-agent cognitive orchestration platform with specialized agents collaborating via AWS Step 
                Functions. Freemium model prioritizing individual users with enterprise expansion in Year 2.
              </p>
            </section>
          </div>

          <div className="modal-footer">
            <button className="btn-close-modal" onClick={onClose}>
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PremiumModal;
