# 🌈 Skill-Badge Quest (SBQ) - Neuro-Diverse Learning Platform

> **Gamified mastery tracking for neuro-diverse kids with blockchain-verified credentials**

Empowering children with autism, ADHD, and learning differences through personalized quest-based learning with immutable skill badges and zero-knowledge progress verification.

## The Mission

**Traditional Education Challenges:**
- ❌ One-size-fits-all curricula
- ❌ Progress tracking doesn't accommodate different learning styles
- ❌ Credentials easily lost or disputed
- ❌ No privacy-preserving verification
- ❌ Limited visual/gamified feedback
- ❌ Lack of individualized pacing

**Skill-Badge Quest Solution:**
- ✅ Customizable quest maps for each child
- ✅ Visual, bite-size milestones
- ✅ Immutable blockchain credentials (NFT badges)
- ✅ Zero-knowledge proofs (privacy-first)
- ✅ Gamified story-based progression
- ✅ Self-paced learning paths

## Core Features

### 🎮 Quest-Based Learning
- **Drag-and-Drop Quest Maps** - Visual pathways parents/teachers customize
- **Story-Level Progression** - Each skill is an adventure
- **Bite-Size Milestones** - Small, achievable goals
- **Multi-Sensory Feedback** - Visual, audio, tactile rewards
- **Choice & Autonomy** - Kids choose their path

### 🏅 NFT Skill Badges
- **Micro-Badges** - Granular skill recognition
- **Mentor-Issued** - Teachers, therapists, peers can award
- **Immutable** - Never deleted or forged
- **Collectible** - Build a badge collection
- **Shareable** - Show off achievements (with permission)

### 🔐 Privacy-First Verification
- **Zero-Knowledge Proofs** - Verify progress without exposing raw data
- **Parent Dashboard** - See progress, control privacy
- **Therapist Portal** - Assign quests, award badges
- **Granular Permissions** - Who sees what data

### 🪙 Learning Coins (Non-Transferable Tokens)
- **Earn Through Milestones** - Complete quests = coins
- **Unlock Story Levels** - Spend coins on new adventures
- **Avatar Customization** - Personalize learning experience
- **No Real Money** - Purely motivational, non-tradable

### 🎨 Neuro-Diverse Design
- **Sensory-Friendly** - Low-stimulation mode, calm colors
- **Predictable Patterns** - Consistent UI, clear expectations
- **Visual Schedules** - See what's next
- **Text-to-Speech** - For non-readers
- **Adjustable Difficulty** - Adapt to skill level

## How It Works

```
1. Parent/Teacher Setup
   Create child profile, customize quest map
   ↓
2. Child Begins Quest
   Interactive story-based learning
   ↓
3. Complete Milestones
   Earn micro-badges (minted as NFTs)
   ↓
4. Collect Learning Coins
   Unlock new story levels
   ↓
5. Progress Verified
   ZK-proofs let others verify without seeing details
   ↓
6. Celebrate Success
   Badge collection, parent dashboard updates
```

## Smart Contracts

### SkillBadgeNFT.sol (ERC-1155)

```solidity
struct Badge {
    uint256 badgeId;
    address student;
    address issuer;      // Teacher, therapist, parent
    string skillName;
    uint8 level;         // 1-5 proficiency
    uint256 timestamp;
    string evidenceURI;  // IPFS link to work sample
}
```

**Functions:**
- `mintBadge()` - Mentor issues badge to student
- `batchMint()` - Award multiple badges at once
- `verifySkill()` - ZK-proof verification
- `getBadgeCollection()` - View all student badges

### LearningCoin.sol (ERC-20 Soul-Bound)

```solidity
// Non-transferable tokens for unlocking content
function earnCoins(address student, uint256 amount) external;
function spendCoins(address student, uint256 amount, uint256 levelId) external;
```

### QuestMap.sol

Manages learning pathways and milestone dependencies.

## Tech Stack

### Smart Contracts
- **Polygon/Arbitrum** (Layer 2 for low-cost NFTs)
- **Solidity 0.8.26**
- **ERC-1155** (multi-token badges)
- **OpenZeppelin** (standards)

### Privacy & Identity
- **Ceramic Network** (user-controlled profiles)
- **IDX Protocol** (decentralized identity)
- **zk-SNARKs** (zero-knowledge proofs via Polygon Hermez)
- **Lit Protocol** (access control)

### Storage
- **IPFS/Pinata** (badge media, quest assets)
- **Arweave** (permanent credential storage)

### Frontend
- **Next.js 15** (React framework)
- **Education.com design** (bright, playful, kid-friendly)
- **Framer Motion** (smooth animations)
- **React Accessible** (WCAG 2.1 AAA compliance)

### Partnerships
- **Local Special Education Schools**
- **Autism Advocacy Groups** (Autism Speaks, Autistic Self Advocacy Network)
- **Therapy Centers** (ABA, OT, speech)
- **Parent Support Groups**

## Use Cases

### For Children
- **Autism Spectrum** - Visual schedules, predictable routines
- **ADHD** - Gamified engagement, bite-size goals
- **Dyslexia** - Multi-sensory learning, text-to-speech
- **Sensory Processing** - Adjustable UI, low-stimulation mode
- **Anxiety** - Safe, private, self-paced

### For Parents
- Track progress across therapies
- Share achievements with family
- Portable records (change schools/therapists)
- Privacy control over child's data

### For Educators
- Individualized lesson plans
- Visual progress tracking
- Collaborate with therapists
- Evidence-based milestone setting

### For Therapists
- Assign skill-building quests
- Award micro-badges for progress
- Track across sessions
- Share verified progress with team

## Privacy & Security

### Data Protection
- ✅ **On-Device Storage** - Sensitive data stays local
- ✅ **Encrypted IPFS** - Media encrypted before upload
- ✅ **Zero-Knowledge** - Prove progress without revealing details
- ✅ **Parent-Controlled** - Explicit consent for all sharing

### COPPA Compliance
- ✅ **Parental Consent** - Required for under-13
- ✅ **No Ads** - Child-safe environment
- ✅ **Data Minimization** - Collect only necessary info
- ✅ **Audit Trail** - Blockchain transparency

## Quest Examples

### Math Quest: "Dragon's Treasure"
- **Level 1:** Counting coins (1-10)
- **Level 2:** Adding treasure (simple addition)
- **Level 3:** Splitting loot (division concepts)
- **Badges:** "Coin Counter," "Treasure Hunter," "Math Dragon"

### Reading Quest: "Story Forest"
- **Level 1:** Letter sounds (phonics)
- **Level 2:** Sight words
- **Level 3:** Short sentences
- **Badges:** "Letter Detective," "Word Wizard," "Story Explorer"

### Social Skills Quest: "Friendship Island"
- **Level 1:** Recognizing emotions
- **Level 2:** Turn-taking games
- **Level 3:** Starting conversations
- **Badges:** "Emotion Expert," "Share Star," "Conversation Captain"

## Roadmap

### ✅ V1 (Current)
- [x] Quest map system
- [x] NFT badge minting
- [x] Learning Coins
- [x] Parent dashboard
- [x] Basic ZK verification

### 🚧 V2 (Next 3 months)
- [ ] AI-powered quest recommendations
- [ ] Therapist collaboration portal
- [ ] Mobile app (iOS/Android)
- [ ] Offline mode
- [ ] Multi-language support

### 🔮 V3 (Future)
- [ ] VR/AR quest experiences
- [ ] Peer-to-peer badge trading (with parent approval)
- [ ] Community quest marketplace
- [ ] Integration with IEP (Individualized Education Programs)
- [ ] Analytics for research (anonymized, opt-in)

## Pricing

| User Type | Cost |
|-----------|------|
| Parents (Basic) | FREE |
| Parents (Premium) | $9.99/month (unlimited quests) |
| Schools/Therapists | $49/month (10 students) |
| Badge Minting | ~$0.10 on Polygon L2 |

**Scholarship Program:** Free premium for families in need.

## Impact Metrics

**Goals:**
- Help 10,000+ neuro-diverse children in Year 1
- Partner with 50+ special education programs
- Issue 100,000+ skill badges
- 90%+ parent satisfaction
- Measurable skill improvements

## Contributing

We welcome contributions from:
- Special education teachers
- Therapists (OT, ABA, speech)
- Parents of neuro-diverse children
- Blockchain developers
- UX/accessibility experts

## License

MIT (with child-protection addendum)

---

**Built with ❤️ by NinjjjaBot**

**For every child's unique learning journey. 🌈🎮🏅**
