'use client'

import { useState } from 'react'
import { 
  Home, Award, Map, Star, Trophy, Sparkles,
  ChevronRight, Users, BookOpen, Smile
} from 'lucide-react'
import styles from './page.module.css'

type Page = 'home' | 'quests' | 'badges' | 'parent'

export default function SkillBadgeQuest() {
  const [currentPage, setCurrentPage] = useState<Page>('home')

  const goHome = () => setCurrentPage('home')

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.container}>
          <button className={styles.logo} onClick={goHome}>
            <Sparkles className={styles.logoIcon} />
            <span>Skill-Badge Quest</span>
          </button>
          <nav className={styles.nav}>
            <button onClick={() => setCurrentPage('quests')}>My Quests</button>
            <button onClick={() => setCurrentPage('badges')}>Badges</button>
            <button onClick={() => setCurrentPage('parent')}>Parents</button>
          </nav>
          <button className={styles.homeBtn} onClick={goHome}>
            <Home size={20} />
          </button>
        </div>
      </header>

      {/* Breadcrumb */}
      {currentPage !== 'home' && (
        <div className={styles.breadcrumb}>
          <div className={styles.container}>
            <button onClick={goHome} className={styles.breadcrumbLink}>
              <Home size={16} />
              Home
            </button>
            <ChevronRight size={16} />
            <span>{currentPage.charAt(0).toUpperCase() + currentPage.slice(1)}</span>
          </div>
        </div>
      )}

      {currentPage === 'home' && (
        <>
          <section className={styles.hero}>
            <div className={styles.container}>
              <div className={styles.heroContent}>
                <h1>🌈 Every Child's Learning Adventure!</h1>
                <p>Earn badges, unlock stories, and celebrate your unique skills!</p>
                <div className={styles.heroCta}>
                  <button className={styles.btnPrimary} onClick={() => setCurrentPage('quests')}>
                    <Map size={20} />
                    Start Your Quest
                  </button>
                  <button className={styles.btnSecondary}>
                    Watch How It Works
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.features}>
            <div className={styles.container}>
              <h2>✨ Learning Made Fun!</h2>
              <div className={styles.featureGrid}>
                <button className={styles.featureCard} onClick={() => setCurrentPage('quests')}>
                  <div className={styles.featureIcon} style={{background: 'linear-gradient(135deg, #ff8c42 0%, #ffb74d 100%)'}}>
                    <Map size={48} />
                  </div>
                  <h3>Quest Maps</h3>
                  <p>Choose your own adventure with drag-and-drop pathways!</p>
                </button>

                <button className={styles.featureCard} onClick={() => setCurrentPage('badges')}>
                  <div className={styles.featureIcon} style={{background: 'linear-gradient(135deg, #ffd54f 0%, #ffeb3b 100%)'}}>
                    <Award size={48} />
                  </div>
                  <h3>Skill Badges</h3>
                  <p>Collect forever badges that show what you've mastered!</p>
                </button>

                <button className={styles.featureCard}>
                  <div className={styles.featureIcon} style={{background: 'linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)'}}>
                    <Star size={48} />
                  </div>
                  <h3>Learning Coins</h3>
                  <p>Earn coins to unlock new story levels and adventures!</p>
                </button>

                <button className={styles.featureCard} onClick={() => setCurrentPage('parent')}>
                  <div className={styles.featureIcon} style={{background: 'linear-gradient(135deg, #9c27b0 0%, #ba68c8 100%)'}}>
                    <Users size={48} />
                  </div>
                  <h3>Parent Dashboard</h3>
                  <p>Track progress with privacy-first verification!</p>
                </button>
              </div>
            </div>
          </section>
        </>
      )}

      {currentPage === 'quests' && (
        <section className={styles.content}>
          <div className={styles.container}>
            <h1>🗺️ Your Quest Map</h1>
            <div className={styles.questGrid}>
              <div className={styles.questCard}>
                <div className={styles.questIcon}>🐉</div>
                <h3>Dragon's Treasure</h3>
                <p className={styles.questCategory}>Math Quest</p>
                <div className={styles.questProgress}>
                  <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{width: '60%'}}></div>
                  </div>
                  <span>Level 3 of 5</span>
                </div>
                <button className={styles.btnPrimary}>Continue Quest</button>
              </div>

              <div className={styles.questCard}>
                <div className={styles.questIcon}>🌳</div>
                <h3>Story Forest</h3>
                <p className={styles.questCategory}>Reading Quest</p>
                <div className={styles.questProgress}>
                  <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{width: '40%'}}></div>
                  </div>
                  <span>Level 2 of 5</span>
                </div>
                <button className={styles.btnPrimary}>Continue Quest</button>
              </div>
            </div>
          </div>
        </section>
      )}

      {currentPage === 'badges' && (
        <section className={styles.content}>
          <div className={styles.container}>
            <h1>🏅 My Badge Collection</h1>
            <div className={styles.badgeGrid}>
              <div className={styles.badgeCard}>
                <div className={styles.badgeImage}>
                  <Trophy size={64} />
                </div>
                <h3>Coin Counter</h3>
                <p>Earned: Jan 15, 2026</p>
              </div>

              <div className={styles.badgeCard}>
                <div className={styles.badgeImage}>
                  <Star size={64} />
                </div>
                <h3>Word Wizard</h3>
                <p>Earned: Jan 20, 2026</p>
              </div>

              <div className={styles.badgePlaceholder}>
                <Award size={48} />
                <p>Keep questing to earn more badges!</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {currentPage === 'parent' && (
        <section className={styles.content}>
          <div className={styles.container}>
            <h1>👨‍👩‍👧 Parent Dashboard</h1>
            <div className={styles.parentGrid}>
              <div className={styles.parentCard}>
                <BookOpen size={48} />
                <h3>Progress Tracking</h3>
                <p>See your child's journey with privacy-first verification</p>
              </div>

              <div className={styles.parentCard}>
                <Smile size={48} />
                <h3>Customize Quests</h3>
                <p>Build personalized learning paths for your child's style</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <footer className={styles.footer}>
        <div className={styles.container}>
          <button className={styles.footerLogo} onClick={goHome}>
            <Sparkles size={28} />
            <span>Skill-Badge Quest</span>
          </button>
          <p>🌈 Every child's unique learning journey matters</p>
          <button className={styles.homeButton} onClick={goHome}>
            <Home size={18} />
            Return to Home
          </button>
        </div>
      </footer>
    </div>
  )
}
