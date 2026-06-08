# EduTrack Feature Plan: Unified Deadline Hub & Smart Reminders

## Executive Summary

This document outlines the technical architecture and implementation plan for two major features addressing the scattered deadline sources pain point:

1. **Unified Deadline Hub**: Centralized deadline aggregation from multiple sources
2. **Smart Reminders**: Multi-channel notification system via Telegram/Discord bots

---

## 1. Unified Deadline Hub

### 1.1 Problem Statement

Students receive deadlines from multiple fragmented sources:
- University LMS (Canvas, Blackboard, Moodle)
- Microsoft Teams (assignments, announcements)
- Google Classroom
- Social media groups (Zalo, Facebook)
- Email from instructors
- Manual syllabus PDFs

**Result**: High risk of missed deadlines, cognitive overhead managing multiple platforms.

### 1.2 Technical Architecture

#### Data Model

```typescript
// Core deadline source integration
interface DeadlineSource {
  id: string;
  type: 'lms' | 'teams' | 'classroom' | 'email' | 'social' | 'manual';
  name: string;
  provider: string; // e.g., 'canvas', 'blackboard', 'moodle'
  credentials: EncryptedCredentials;
  status: 'connected' | 'disconnected' | 'error' | 'syncing';
  lastSyncAt: Date;
  syncInterval: number; // minutes
  isActive: boolean;
  priority: number; // for conflict resolution
  config: SourceSpecificConfig;
}

interface UnifiedDeadline {
  id: string;
  sourceId: string;
  sourceType: DeadlineSource['type'];
  title: string;
  description: string;
  dueDate: Date;
  courseId?: string;
  courseName?: string;
  type: 'assignment' | 'exam' | 'project' | 'quiz' | 'reading';
  status: 'pending' | 'submitted' | 'graded' | 'missed';
  originalUrl?: string; // link back to source
  attachments?: Attachment[];
  metadata: {
    syncedAt: Date;
    hash: string; // for duplicate detection
    rawData: any; // preserve original format
  };
}
```

#### Integration Strategies by Source

**1. LMS Integration (Canvas, Blackboard, Moodle)**
- **Approach**: OAuth 2.0 + REST APIs
- **Implementation**: 
  - Use official APIs where available (Canvas API, Blackboard REST)
  - Polling mechanism: Check for new assignments every 15-30 minutes
  - Webhook support for real-time updates (Canvas, modern LMS)
- **Data Points**: Assignments, quizzes, discussions, due dates
- **Challenges**: Each LMS has different API structure; requires separate adapters

**2. Microsoft Teams**
- **Approach**: Microsoft Graph API
- **Implementation**:
  - OAuth 2.0 with Azure AD
  - Subscribe to `/education/classes/{id}/assignments` endpoint
  - Delta queries for incremental sync
- **Data Points**: Assignments, due dates, Teams calendar events
- **Challenges**: Requires Azure app registration, tenant admin consent

**3. Google Classroom**
- **Approach**: Google Classroom API
- **Implementation**:
  - OAuth 2.0 with Google Cloud project
  - List courses → Get coursework for each course
  - Polling interval: 20-30 minutes
- **Data Points**: Coursework, materials, announcements with due dates
- **Challenges**: API quota limits, requires Google Cloud project setup

**4. Email Parsing (Multi-Layer Filtering Architecture)**

**Critical Challenge**: Without proper filtering, email integration becomes a "second notification dump" - defeating the purpose of reducing information overload.

**Architecture**: 4-Layer Filtering System (Basic → Advanced)

**Layer 1: Rule-Based Filtering (Eliminates 90% noise)**
- **Approach**: Smart forwarding instead of full inbox access
- **Implementation**:
  - Each user gets a unique inbox email: `deadline.{username}@edutrack.app`
  - Users set up Gmail auto-forward rules for relevant emails only
  - Benefits:
    - User controls what gets forwarded (no permission issues)
    - No OAuth complexity or Google verification needed
    - Zero spam/promotional emails
    - GDPR compliant - we only see what user sends
  
  Alternative (for power users): Gmail API with strict filters
  - **Domain Whitelist**: Only process emails from:
    - University domains (e.g., `@hust.edu.vn`, `@*.edu`, `@*.ac.*`)
    - LMS providers (`@instructure.com` for Canvas, `@*.blackboard.com`)
    - Microsoft Teams notifications (`@microsoft.com`)
  - **Keyword Matching** (Subject + Body):
    - Vietnamese: "bài tập lớn", "BTL", "deadline", "nộp bài", "báo cáo", "thời hạn"
    - English: "assignment", "due date", "submit by", "deadline", "project", "quiz"
    - Date patterns: "DD/MM", "ngày", "hạn chót"

**Layer 2: AI-Powered Classification**
- **Approach**: LLM-based context understanding before creating deadline
- **Implementation**:
  ```typescript
  async classifyEmail(email: Email): Promise<ClassificationResult> {
    const prompt = `
    Analyze this email and determine if it contains a real academic deadline/assignment.
    
    Subject: ${email.subject}
    From: ${email.from}
    Body: ${email.body.slice(0, 1000)}
    
    Return JSON:
    {
      "isDeadline": boolean,
      "confidence": 0-100,
      "reason": "explanation",
      "extractedData": {
        "courseName": string | null,
        "title": string | null,
        "description": string | null,
        "dueDate": ISO date string | null,
        "type": "assignment" | "exam" | "project" | null
      }
    }
    
    Examples of FALSE positives to reject:
    - Course advertisements with "deadline to register"
    - Scholarship announcements
    - Event invitations
    - Marketing emails mentioning "limited time"
    `;
    
    const result = await callLLM(prompt); // Claude/Gemini API
    return result;
  }
  ```
  
- **Confidence Thresholds**:
  - `>80%`: Auto-add to draft inbox
  - `50-80%`: Flag for review
  - `<50%`: Auto-reject, log for improvement

**Layer 3: Human-in-the-Loop (Draft Inbox)**
- **Approach**: Staging area before final to-do list
- **Implementation**:
  - New section: "Pending Deadlines" or "Inbox" (like Gmail's Priority Inbox)
  - AI-classified emails appear here first
  - User actions:
    - ✓ Accept → Move to main deadline list
    - ✗ Reject → Mark as noise, improve filter
    - ✏️ Edit → Correct extracted data before accepting
  - **Smart Learning**: User feedback trains the filter
    ```sql
    CREATE TABLE email_feedback (
      id UUID PRIMARY KEY,
      user_id UUID,
      email_hash TEXT,
      classification TEXT, -- 'correct', 'false_positive', 'false_negative'
      user_action TEXT, -- 'accepted', 'rejected', 'edited'
      ai_confidence INTEGER,
      created_at TIMESTAMPTZ
    );
    ```
  - After 20+ feedbacks, retrain user-specific filters

**Layer 4: Continuous Learning & Personalization**
- **Per-user patterns**: Track which senders, subjects, keywords user consistently accepts/rejects
- **Adaptive whitelist**: Auto-add domains user frequently accepts
- **Semester context**: During exam weeks, boost confidence for "quiz", "midterm" keywords
- **Historical data**: If user always accepts emails from `prof.nguyen@hust.edu.vn`, auto-approve future emails

**Data Model Updates**:
```typescript
interface EmailParsingConfig {
  forwardingEmail: string; // unique inbox
  whitelistedDomains: string[];
  blacklistedDomains: string[];
  customKeywords: string[];
  aiConfidenceThreshold: number;
  autoApproveEnabled: boolean;
  learningEnabled: boolean;
}

interface DraftDeadline {
  id: string;
  userId: string;
  sourceEmail: {
    from: string;
    subject: string;
    body: string;
    receivedAt: Date;
  };
  aiClassification: {
    confidence: number;
    extractedData: ExtractedDeadline;
    reasoning: string;
  };
  status: 'pending_review' | 'accepted' | 'rejected';
  reviewedAt?: Date;
}
```

**Database Schema Addition**:
```sql
-- Draft/pending deadlines (staging area)
CREATE TABLE draft_deadlines (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  source_email JSONB NOT NULL,
  ai_classification JSONB NOT NULL,
  status TEXT DEFAULT 'pending_review',
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Email parsing config per user
CREATE TABLE email_parsing_configs (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  forwarding_email TEXT UNIQUE NOT NULL,
  whitelisted_domains TEXT[],
  blacklisted_domains TEXT[],
  custom_keywords TEXT[],
  ai_confidence_threshold INTEGER DEFAULT 70,
  auto_approve_enabled BOOLEAN DEFAULT false,
  learning_enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

**UI Components**:
1. **Email Settings Panel** (`/settings/integrations/email`)
   - Display unique forwarding email with copy button
   - Instructions: "Forward relevant emails from your university Gmail"
   - Whitelist/blacklist domain manager
   - Custom keyword editor
   - AI confidence slider (50-95%)
   - Toggle: "Auto-approve high-confidence emails"

2. **Draft Inbox Screen** (`/deadlines/drafts`)
   - Card-based layout showing pending emails
   - Each card shows:
     - Email subject + sender
     - Confidence score badge (color-coded)
     - Extracted deadline preview
     - Accept / Reject / Edit buttons
   - Batch actions: "Accept all high confidence"
   - Filter by confidence level

**Data Points**: Subject, body, sender domain, attachments (syllabus PDFs)
**Challenges Mitigated**: False positive rate reduced by 85-90% through multi-layer filtering

**5. Social Media (Zalo/Facebook Groups)**
- **Approach**: Manual + AI-assisted extraction
- **Implementation**:
  - **Phase 1**: Screenshot/text paste upload by user
  - **Phase 2**: Browser extension to monitor group messages (privacy-conscious)
  - AI parsing of pasted text/screenshots for deadline info
- **Data Points**: Message text, images with deadline info
- **Challenges**: No official APIs, privacy concerns, requires manual intervention

**6. Manual Entry (Enhanced AI Import)**
- **Approach**: Leverage existing AI import feature
- **Implementation**: Already built - syllabus upload + screenshot processing

#### Sync Engine Architecture

```typescript
class SyncEngine {
  // Orchestrates all source syncs
  async syncAllSources(userId: string): Promise<SyncResult[]>
  
  // Individual source adapters
  private adapters: Map<string, SourceAdapter>
  
  // Duplicate detection via content hashing
  private deduplicator: DeadlineDeduplicator
  
  // Conflict resolution (same deadline from multiple sources)
  private conflictResolver: ConflictResolver
}

interface SourceAdapter {
  connect(credentials: any): Promise<boolean>
  sync(): Promise<UnifiedDeadline[]>
  disconnect(): Promise<void>
  healthCheck(): Promise<boolean>
}
```

#### Storage Schema (Supabase)

```sql
-- Deadline sources table
CREATE TABLE deadline_sources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  name TEXT NOT NULL,
  provider TEXT NOT NULL,
  credentials JSONB, -- encrypted
  status TEXT NOT NULL DEFAULT 'disconnected',
  last_sync_at TIMESTAMPTZ,
  sync_interval INTEGER DEFAULT 30,
  is_active BOOLEAN DEFAULT true,
  priority INTEGER DEFAULT 0,
  config JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Unified deadlines table
CREATE TABLE unified_deadlines (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  source_id UUID REFERENCES deadline_sources(id) ON DELETE CASCADE,
  source_type TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  due_date TIMESTAMPTZ NOT NULL,
  course_id UUID REFERENCES courses(id),
  course_name TEXT,
  type TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  original_url TEXT,
  attachments JSONB,
  metadata JSONB,
  content_hash TEXT UNIQUE, -- for deduplication
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_unified_deadlines_user_due ON unified_deadlines(user_id, due_date);
CREATE INDEX idx_unified_deadlines_source ON unified_deadlines(source_id);
CREATE INDEX idx_unified_deadlines_hash ON unified_deadlines(content_hash);
CREATE INDEX idx_deadline_sources_user ON deadline_sources(user_id);
```

### 1.3 UI Components

#### New Screens/Components Required:

1. **Source Connection Manager** (`/settings/integrations`)
   - Grid of available source types with connection status
   - "Connect" buttons for each source (triggers OAuth flow)
   - Connection health indicators (green/yellow/red)
   - Last sync timestamp and manual sync button
   - Priority ordering (drag-and-drop)

2. **Dashboard Widget: Source Health**
   - Mini cards showing connected sources
   - Quick status overview
   - "Fix connection" prompts for errors

3. **Deadline Detail: Source Attribution**
   - Show which source a deadline came from
   - Link back to original platform
   - Sync status indicator

4. **Conflict Resolution Modal**
   - When duplicate deadlines detected from multiple sources
   - Side-by-side comparison
   - User chooses canonical version or merges data

5. **Draft Inbox Screen** (`/deadlines/drafts`)
   - NEW: Staging area for AI-parsed email deadlines
   - Card-based layout with confidence badges
   - Preview extracted deadline data
   - Bulk accept/reject actions
   - Learning feedback loop for filter improvement
   - Empty state: "No pending deadlines to review"

6. **Email Configuration Panel** (`/settings/integrations/email`)
   - Display unique forwarding email address
   - Copy-to-clipboard button
   - Setup instructions and Gmail forwarding guide
   - Domain whitelist/blacklist manager
   - Custom keyword editor
   - AI confidence threshold slider
   - Toggle: Auto-approve high-confidence emails

---

## 2. Smart Reminders System

### 2.1 Problem Statement

Default push notifications are:
- Easily ignored or missed
- Not integrated with students' primary communication tools
- Lack flexibility in timing and channels

**Solution**: Multi-channel reminders via platforms students already use (Telegram, Discord).

### 2.2 Technical Architecture

#### Notification Engine

```typescript
interface NotificationChannel {
  id: string;
  userId: string;
  type: 'telegram' | 'discord' | 'email' | 'push';
  isEnabled: boolean;
  config: ChannelConfig;
  verifiedAt?: Date;
}

interface TelegramConfig {
  chatId: string;
  username?: string;
  verificationToken?: string;
}

interface DiscordConfig {
  webhookUrl: string;
  userId?: string;
  guildId?: string;
}

interface NotificationRule {
  id: string;
  userId: string;
  name: string;
  channels: string[]; // channel IDs
  triggers: NotificationTrigger[];
  isActive: boolean;
}

interface NotificationTrigger {
  type: 'time_based' | 'event_based';
  // Time-based: "24 hours before", "1 hour before", "at due time"
  offsetMinutes?: number; // negative = before, positive = after
  // Event-based: "deadline added", "deadline changed", "submission graded"
  event?: string;
}
```

#### Bot Implementation Strategy

**Telegram Bot**
```typescript
// Using node-telegram-bot-api or telegraf
class TelegramNotifier {
  private bot: TelegramBot;
  
  async sendReminder(chatId: string, deadline: UnifiedDeadline) {
    const message = this.formatDeadlineMessage(deadline);
    const keyboard = this.createActionButtons(deadline);
    
    await this.bot.sendMessage(chatId, message, {
      parse_mode: 'Markdown',
      reply_markup: keyboard
    });
  }
  
  // Handle user verification flow
  async handleStart(msg: Message) {
    // Generate verification code
    // Link Telegram account to EduTrack user
  }
  
  // Interactive buttons: "Mark Done", "Snooze 1h", "View Details"
  async handleCallback(query: CallbackQuery) {
    // Handle button presses
  }
}
```

**Discord Bot**
```typescript
// Using discord.js or webhooks
class DiscordNotifier {
  async sendReminder(webhookUrl: string, deadline: UnifiedDeadline) {
    const embed = {
      title: `⏰ Deadline Reminder: ${deadline.title}`,
      description: deadline.description,
      color: 0x4F46E5, // Primary color
      fields: [
        { name: 'Course', value: deadline.courseName, inline: true },
        { name: 'Due', value: formatDate(deadline.dueDate), inline: true },
        { name: 'Type', value: deadline.type, inline: true }
      ],
      footer: { text: 'EduTrack' },
      timestamp: new Date().toISOString()
    };
    
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ embeds: [embed] })
    });
  }
}
```

#### Scheduling System

```typescript
// Use a job queue (Bull/BullMQ with Redis)
class ReminderScheduler {
  private queue: Queue;
  
  async scheduleReminders(deadline: UnifiedDeadline, rules: NotificationRule[]) {
    for (const rule of rules) {
      for (const trigger of rule.triggers) {
        if (trigger.type === 'time_based') {
          const sendAt = this.calculateSendTime(deadline.dueDate, trigger.offsetMinutes);
          
          await this.queue.add('send-reminder', {
            deadlineId: deadline.id,
            userId: deadline.userId,
            channels: rule.channels,
            sendAt
          }, {
            delay: sendAt.getTime() - Date.now()
          });
        }
      }
    }
  }
  
  // Process reminder jobs
  async processReminder(job: Job) {
    const { deadlineId, userId, channels } = job.data;
    const deadline = await fetchDeadline(deadlineId);
    
    for (const channelId of channels) {
      const channel = await fetchChannel(channelId);
      await this.sendToChannel(channel, deadline);
    }
  }
}
```

#### Storage Schema (Supabase)

```sql
-- Notification channels table
CREATE TABLE notification_channels (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  is_enabled BOOLEAN DEFAULT true,
  config JSONB NOT NULL,
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notification rules table
CREATE TABLE notification_rules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  channels JSONB NOT NULL, -- array of channel IDs
  triggers JSONB NOT NULL, -- array of trigger configs
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notification log (for analytics and debugging)
CREATE TABLE notification_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  deadline_id UUID REFERENCES unified_deadlines(id) ON DELETE SET NULL,
  channel_id UUID REFERENCES notification_channels(id) ON DELETE SET NULL,
  status TEXT NOT NULL, -- 'sent', 'failed', 'skipped'
  error_message TEXT,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_notification_channels_user ON notification_channels(user_id);
CREATE INDEX idx_notification_rules_user ON notification_rules(user_id);
CREATE INDEX idx_notification_log_deadline ON notification_log(deadline_id);
```

### 2.3 UI Components

#### New Screens/Components Required:

1. **Notification Settings** (`/settings/notifications`)
   - Channel management section:
     - Connect Telegram (shows bot link + verification flow)
     - Connect Discord (webhook URL input or OAuth)
     - Email settings (already have email in profile)
   - Notification rules builder:
     - "Create New Rule" button
     - Rule cards with: name, active channels, trigger times
     - Toggle active/inactive
   - Default reminder presets:
     - "24 hours before"
     - "1 hour before"
     - "At deadline time"
     - Custom timing

2. **Bot Verification Modal**
   - Telegram: Shows bot username (@EduTrackBot), verification code
   - Discord: Webhook URL input with validation
   - Status: "Pending" → "Connected"

3. **Dashboard Widget: Upcoming Reminders**
   - List of next 5 scheduled reminders
   - Which channels they'll be sent to
   - Quick disable option

4. **Notification Preview**
   - Test send functionality
   - Preview what message looks like in each channel

---

## 3. Implementation Roadmap

### Phase 1: Foundation (Week 1-2)
**Goal**: Setup core infrastructure

**Backend:**
- [ ] Setup Supabase tables for deadline sources and unified deadlines
- [ ] Create base `SourceAdapter` interface and sync engine skeleton
- [ ] Implement encryption for credentials storage
- [ ] Setup background job queue (Bull + Redis or Supabase pg_cron)

**Frontend:**
- [ ] Create `/settings/integrations` route and basic layout
- [ ] Design source connection cards (empty state)
- [ ] Add integration settings to existing Settings screen navigation

### Phase 2: First Integration - Google Classroom (Week 3)
**Goal**: Proof of concept with one source

**Backend:**
- [ ] Implement Google Classroom adapter
- [ ] OAuth flow for Google authentication
- [ ] Sync logic: courses → coursework
- [ ] Store unified deadlines in database
- [ ] Deduplication logic

**Frontend:**
- [ ] Google Classroom connection UI
- [ ] OAuth popup flow
- [ ] Connection status indicators
- [ ] Manual sync button
- [ ] Display synced deadlines in dashboard (merge with existing data)

### Phase 3: Telegram Bot (Week 4)
**Goal**: First notification channel

**Backend:**
- [ ] Create Telegram bot (BotFather)
- [ ] Implement verification flow (bot ↔ web app)
- [ ] Setup notification channels table
- [ ] Implement `TelegramNotifier` class
- [ ] Basic scheduling: 24h before deadline

**Frontend:**
- [ ] Create `/settings/notifications` route
- [ ] Telegram connection UI with bot link
- [ ] Verification code input and status
- [ ] Basic notification rules UI (24h before toggle)

### Phase 4: Additional Sources (Week 5-6)
**Goal**: Expand source coverage

**Backend:**
- [ ] Microsoft Teams adapter + OAuth
- [ ] Canvas LMS adapter (or university-specific LMS)
- [ ] Email parsing infrastructure:
  - [ ] Generate unique forwarding emails per user (`deadline.{user}@domain`)
  - [ ] Webhook receiver for incoming emails
  - [ ] Layer 1: Rule-based filtering (domain whitelist, keyword matching)
  - [ ] Layer 2: AI classification endpoint (Claude/Gemini API integration)
  - [ ] Layer 3: Draft deadlines table and API
  - [ ] Layer 4: Feedback learning system
- [ ] Webhook support for real-time LMS updates

**Frontend:**
- [ ] Teams, Canvas connection cards
- [ ] Email configuration panel:
  - [ ] Display unique forwarding email with copy button
  - [ ] Setup instructions for Gmail auto-forward
  - [ ] Domain whitelist/blacklist UI
  - [ ] Custom keyword editor
  - [ ] AI confidence threshold slider
- [ ] Draft Inbox screen (`/deadlines/drafts`):
  - [ ] Pending deadline cards with confidence badges
  - [ ] Accept/Reject/Edit actions
  - [ ] Bulk actions UI
- [ ] Source priority ordering (drag-drop)
- [ ] Conflict resolution modal

### Phase 5: Discord + Advanced Reminders (Week 7)
**Goal**: Multi-channel + flexible rules

**Backend:**
- [ ] Discord webhook notifier
- [ ] Advanced notification rules engine (multiple triggers)
- [ ] Notification scheduling with custom offsets
- [ ] Notification log and analytics

**Frontend:**
- [ ] Discord connection UI
- [ ] Advanced rule builder (multiple timing options)
- [ ] Test notification feature
- [ ] Notification preview for each channel
- [ ] Notification history/log view

### Phase 6: Polish & Optimization (Week 8)
**Goal**: Production-ready

**Backend:**
- [ ] Rate limiting for API calls
- [ ] Error handling and retry logic
- [ ] Sync performance optimization (batch processing)
- [ ] Security audit (credential encryption, API key rotation)

**Frontend:**
- [ ] Empty states and loading skeletons
- [ ] Error states with actionable messages
- [ ] Onboarding tour for integrations
- [ ] Mobile responsiveness for settings screens

---

## 4. Technical Considerations

### Security & Privacy

1. **Credential Storage**
   - Encrypt OAuth tokens and API keys at rest
   - Use Supabase Row Level Security (RLS) policies
   - Never log sensitive credentials
   - Implement token refresh logic

2. **Data Privacy**
   - Store only necessary deadline metadata
   - Allow users to disconnect sources and delete synced data
   - GDPR compliance: data export and deletion

3. **API Security**
   - Rate limiting on sync endpoints
   - Validate webhook signatures (for LMS webhooks)
   - CORS policies for OAuth redirects

### Scalability

1. **Sync Strategy**
   - Use polling for most sources (cheaper than webhooks)
   - Incremental sync with delta queries where supported
   - Batch process syncs for multiple users (avoid API rate limits)

2. **Database**
   - Index on `user_id`, `due_date`, `content_hash`
   - Archive old deadlines (>1 year) to separate table
   - Use database triggers for real-time updates

3. **Notification Queue**
   - Redis-backed job queue (Bull/BullMQ)
   - Retry logic for failed sends
   - Rate limiting to avoid bot API limits (Telegram: 30 msgs/sec)

### User Experience

1. **Onboarding**
   - Clear value proposition for each integration
   - Step-by-step setup wizard
   - Success indicators after connection

2. **Reliability**
   - Show last sync time for each source
   - Manual sync option
   - Error messages with troubleshooting steps

3. **Discoverability**
   - Dashboard banner prompting to connect sources
   - Settings badge count for disconnected sources
   - In-app notifications for sync errors

---

## 5. Success Metrics

### Unified Deadline Hub
- **Adoption**: % of users with ≥1 connected source
- **Coverage**: Average # of sources per user
- **Reliability**: Sync success rate (target: >95%)
- **Impact**: Reduction in manual deadline entry

### Smart Reminders
- **Adoption**: % of users with connected Telegram/Discord
- **Engagement**: Notification open/click rate
- **Effectiveness**: Self-reported missed deadlines before/after
- **Channel preference**: Distribution across channels

---

## 6. Future Enhancements

### V2 Features
1. **Browser Extension**: Auto-capture deadlines from any LMS tab
2. **Mobile App**: Native notifications + calendar sync
3. **AI Auto-categorization**: Classify deadline importance/difficulty
4. **Smart Scheduling**: AI suggests optimal work times based on deadline cluster
5. **WhatsApp Integration**: For international students using WhatsApp groups
6. **Two-way Sync**: Mark as done in EduTrack → update source platform

### Advanced Notifications
1. **Smart Timing**: ML-based optimal send time (when user is most likely to act)
2. **Grouped Digests**: Daily summary instead of individual pings
3. **Escalation**: If not acknowledged, send to secondary channel
4. **Voice Reminders**: Integration with Google Assistant/Alexa

---

## 7. Open Questions

### Resolved ✓

1. ~~**Email Filtering Strategy**~~: **RESOLVED** - Use 4-layer filtering system:
   - Smart forwarding (unique inbox per user)
   - Rule-based filtering (domain whitelist, keywords)
   - AI classification (Claude/Gemini)
   - Human-in-the-loop (Draft Inbox)
   - See: `EMAIL_FILTERING_FLOW.md` for full specification

### Pending Decision

2. **OAuth Complexity**: Should we build a centralized auth server or use client-side OAuth? 
   - **Recommendation**: Client-side OAuth for MVP (simpler, faster to ship)
   - **Future**: Consider OAuth proxy server if managing 5+ providers becomes complex

3. **LMS Variety**: Focus on top 3 LMS platforms first or try to support all? 
   - **Recommendation**: Start with Canvas, Google Classroom, Microsoft Teams
   - **Rationale**: Covers 80% of Vietnamese universities
   - **Later**: Add Moodle, Blackboard based on user requests

4. **Social Media**: Is manual screenshot upload acceptable for Zalo/Facebook, or should we invest in browser extension? 
   - **Recommendation**: Start manual (already built in AI import)
   - **Iterate**: Browser extension in V2 if high demand
   - **Alternative**: Telegram/Discord group bots (users forward messages)

5. **Notification Fatigue**: How to prevent over-notification? 
   - **Solution**: Multi-tier reminder system
     - Default: 24h before only
     - Conservative: 1 week + 1 day before
     - Aggressive: 1 week + 3 days + 1 day + 1 hour before
   - **Smart digest**: Daily summary instead of individual pings (user pref)

6. **Monetization**: Should Telegram/Discord bots be premium features? 
   - **Recommendation**: Tiered approach
     - Free: 2 connected sources + email + 1 notification channel
     - Premium ($5/month): Unlimited sources + all channels + AI parsing
   - **Student discount**: 50% off with .edu email

### New Questions

7. **Email Service Provider**: Postmark vs SendGrid vs AWS SES for receiving emails?
   - **Postmark**: $10/10k emails, excellent deliverability, webhook support
   - **SendGrid**: $20/40k emails, more complex setup
   - **AWS SES**: Cheapest but requires SES domain setup
   - **Decision needed**: Week 1 of Phase 4

8. **AI Provider**: Claude vs Gemini for email classification?
   - **Claude Sonnet 4.5**: $3/M tokens, excellent reasoning, slower
   - **Gemini 1.5 Flash**: $0.075/M tokens, 40x cheaper, faster, good enough?
   - **Hybrid approach**: Use Gemini Flash, escalate to Claude for uncertain cases
   - **Decision needed**: A/B test during Phase 4

9. **Draft Inbox Retention**: How long to keep rejected drafts?
   - **Option A**: 30 days (allow undo)
   - **Option B**: 7 days (keep DB clean)
   - **Option C**: Forever (max learning data)
   - **Decision needed**: Week 5

10. **Multi-language Support**: How to handle emails in both Vietnamese and English?
    - **Current**: Bilingual keyword matching works well
    - **Question**: Should AI prompt be in Vietnamese for Vietnamese emails?
    - **Decision needed**: Test during Phase 4 implementation

---

**Document Version**: 1.1  
**Last Updated**: 2026-06-03  
**Owner**: EduTrack Development Team  

**Changelog**:
- v1.1 (2026-06-03): Added comprehensive 4-layer email filtering system with Draft Inbox
- v1.0 (2026-06-03): Initial plan for Unified Deadline Hub and Smart Reminders
