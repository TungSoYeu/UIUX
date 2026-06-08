# Email Filtering Flow - Technical Specification

## Overview

This document details the 4-layer email filtering system designed to prevent EduTrack from becoming a "second notification dump" while effectively extracting academic deadlines.

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    STUDENT'S GMAIL INBOX                         │
│  (Instructors, LMS, Teams, Mixed with spam/promotions)          │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ User sets Gmail auto-forward rule:
                         │ "Forward emails from @hust.edu.vn 
                         │  containing 'deadline' OR 'assignment'"
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│              UNIQUE USER INBOX (Layer 1 Filter)                 │
│         deadline.student123@edutrack.app                        │
│                                                                  │
│  ✓ Only receives emails user chose to forward                  │
│  ✓ Zero spam (user already filtered at source)                 │
│  ✓ No OAuth permission issues                                  │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ Webhook trigger on email received
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                  LAYER 2: RULE-BASED FILTER                     │
│                                                                  │
│  Domain Whitelist Check:                                        │
│  ✓ @*.edu, @*.ac.*, @instructure.com, @microsoft.com          │
│  ✗ Reject if not in whitelist (backup filter)                  │
│                                                                  │
│  Keyword Pattern Matching (Subject + Body):                     │
│  ✓ "deadline", "due date", "assignment", "bài tập", "nộp bài" │
│  ✗ Reject if no keywords found                                 │
│                                                                  │
│  Date Pattern Extraction:                                       │
│  • Regex: "DD/MM/YYYY", "submit by [date]", "due on [date]"   │
│  ✗ Reject if no date pattern detected                          │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ 90% of noise filtered out
                         │ Remaining emails → AI processing
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│               LAYER 3: AI CLASSIFICATION                         │
│                                                                  │
│  LLM Prompt (Claude/Gemini):                                    │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ "Analyze this email. Is it a real academic deadline?   │   │
│  │  Return: {                                              │   │
│  │    isDeadline: true/false,                              │   │
│  │    confidence: 0-100,                                   │   │
│  │    extractedData: {                                     │   │
│  │      courseName, title, description, dueDate, type      │   │
│  │    },                                                   │   │
│  │    reasoning: 'explanation'                             │   │
│  │  }"                                                     │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  Decision Logic:                                                │
│  • Confidence > 80% → Send to Draft Inbox (auto-approve opt.)  │
│  • Confidence 50-80% → Send to Draft Inbox (flag for review)   │
│  • Confidence < 50% → Auto-reject, log for analysis            │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ High-confidence emails only
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│          LAYER 4: HUMAN-IN-THE-LOOP (Draft Inbox)              │
│                    /deadlines/drafts                            │
│                                                                  │
│  ┌──────────────────────────────────────────────────────┐      │
│  │  📧 Email from prof.nguyen@hust.edu.vn         [95%] │      │
│  │  Subject: "Bài tập lớn môn AI - Hạn nộp 15/06"      │      │
│  │                                                       │      │
│  │  Extracted Deadline:                                 │      │
│  │  📚 Course: Artificial Intelligence                  │      │
│  │  📝 Title: Bài tập lớn môn AI                        │      │
│  │  📅 Due: June 15, 2026 at 11:59 PM                  │      │
│  │  📋 Type: Assignment                                 │      │
│  │                                                       │      │
│  │  [✓ Accept]  [✗ Reject]  [✏️ Edit]                  │      │
│  └──────────────────────────────────────────────────────┘      │
│                                                                  │
│  User Actions:                                                  │
│  • Accept → Move to main deadline list                         │
│  • Reject → Mark as false positive, train filter               │
│  • Edit → Correct data, then accept                            │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ User feedback loop
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│              LAYER 5: CONTINUOUS LEARNING                       │
│                                                                  │
│  Collect Feedback:                                              │
│  • Which emails did user accept? (True positives)               │
│  • Which emails did user reject? (False positives)              │
│  • What edits did user make? (Extraction quality)               │
│                                                                  │
│  Adaptive Improvements:                                         │
│  • Auto-whitelist frequently accepted sender domains            │
│  • Boost confidence for keywords user accepts                   │
│  • Lower confidence for patterns user rejects                   │
│  • Personalized filtering after 20+ feedback entries            │
│                                                                  │
│  Result: Filter becomes smarter over time per user              │
└─────────────────────────────────────────────────────────────────┘
                         │
                         │ Accepted deadlines
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                  MAIN DEADLINE LIST                              │
│               (Dashboard, Calendar, etc.)                        │
│                                                                  │
│  Only verified, relevant academic deadlines                     │
│  Zero spam, zero noise                                          │
└─────────────────────────────────────────────────────────────────┘
```

---

## Implementation Details

### 1. Unique Email Generation

**Endpoint**: `POST /api/email/generate-inbox`

**Logic**:
```typescript
async function generateUniqueInbox(userId: string): Promise<string> {
  // Format: deadline.{username}{random}@edutrack.app
  // Example: deadline.student123abc@edutrack.app
  
  const username = await getUserUsername(userId);
  const randomSuffix = generateSecureToken(6); // alphanumeric
  const email = `deadline.${username}${randomSuffix}@edutrack.app`;
  
  // Store in database
  await supabase.from('email_parsing_configs').insert({
    user_id: userId,
    forwarding_email: email,
    whitelisted_domains: DEFAULT_EDU_DOMAINS,
    ai_confidence_threshold: 70
  });
  
  // Configure email routing (Postmark/SendGrid webhook)
  await configureEmailWebhook(email, userId);
  
  return email;
}
```

### 2. Webhook Receiver

**Endpoint**: `POST /api/webhooks/email`

**Payload** (from Postmark/SendGrid):
```json
{
  "To": "deadline.student123abc@edutrack.app",
  "From": "prof.nguyen@hust.edu.vn",
  "Subject": "Bài tập lớn môn AI - Hạn nộp 15/06",
  "TextBody": "Email content...",
  "HtmlBody": "<html>...</html>",
  "Attachments": [],
  "ReceivedAt": "2026-06-03T10:30:00Z"
}
```

**Processing Flow**:
```typescript
async function handleIncomingEmail(webhook: EmailWebhook) {
  const userId = await getUserIdFromEmail(webhook.To);
  const config = await getEmailConfig(userId);
  
  // Layer 2: Rule-based filtering
  const passedRules = applyRuleBasedFilter(webhook, config);
  if (!passedRules) {
    await logRejection(userId, webhook, 'rule_based_filter');
    return;
  }
  
  // Layer 3: AI classification
  const classification = await classifyWithAI(webhook);
  
  if (classification.confidence < 50) {
    await logRejection(userId, webhook, 'low_confidence');
    return;
  }
  
  // Auto-approve if confidence > 80% and setting enabled
  if (classification.confidence > 80 && config.auto_approve_enabled) {
    await createDeadline(userId, classification.extractedData);
    await notifyUser('New deadline added automatically');
  } else {
    // Send to draft inbox
    await createDraftDeadline(userId, webhook, classification);
    await notifyUser('New deadline waiting for review');
  }
}
```

### 3. Rule-Based Filter

```typescript
function applyRuleBasedFilter(
  email: EmailWebhook, 
  config: EmailParsingConfig
): boolean {
  // Check domain whitelist
  const senderDomain = extractDomain(email.From);
  if (!config.whitelistedDomains.includes(senderDomain)) {
    // Check if it's a known educational domain
    if (!isEducationalDomain(senderDomain)) {
      return false;
    }
  }
  
  // Check blacklist
  if (config.blacklistedDomains.includes(senderDomain)) {
    return false;
  }
  
  // Keyword matching
  const text = `${email.Subject} ${email.TextBody}`.toLowerCase();
  const keywords = [
    ...DEFAULT_KEYWORDS_VI,
    ...DEFAULT_KEYWORDS_EN,
    ...config.customKeywords
  ];
  
  const hasKeyword = keywords.some(kw => text.includes(kw.toLowerCase()));
  if (!hasKeyword) {
    return false;
  }
  
  // Date pattern check
  const hasDatePattern = DATE_PATTERNS.some(pattern => pattern.test(text));
  if (!hasDatePattern) {
    return false;
  }
  
  return true;
}

const DEFAULT_KEYWORDS_VI = [
  'deadline', 'bài tập', 'nộp bài', 'hạn nộp', 'báo cáo', 
  'thời hạn', 'bài tập lớn', 'BTL', 'tiểu luận'
];

const DEFAULT_KEYWORDS_EN = [
  'assignment', 'due date', 'deadline', 'submit', 'submission',
  'project', 'homework', 'quiz', 'exam', 'midterm', 'final'
];

const DATE_PATTERNS = [
  /\d{1,2}\/\d{1,2}\/\d{4}/, // DD/MM/YYYY
  /\d{4}-\d{2}-\d{2}/, // YYYY-MM-DD
  /(due|submit|nộp|hạn).{0,20}(on|by|trước|vào)/i,
  /(ngày|date|deadline).{0,20}\d{1,2}/i
];
```

### 4. AI Classification

```typescript
async function classifyWithAI(email: EmailWebhook): Promise<Classification> {
  const prompt = `
You are an AI assistant helping university students filter their email for academic deadlines.

Analyze this email and determine:
1. Is this a real academic deadline/assignment for a student?
2. If yes, extract the deadline details

Email Details:
- From: ${email.From}
- Subject: ${email.Subject}
- Body: ${email.TextBody.slice(0, 2000)}

Important Context:
- REJECT promotional/marketing emails (course ads, scholarship announcements)
- REJECT event invitations (unless graded/mandatory)
- REJECT administrative notifications (password resets, account updates)
- ACCEPT real assignments, projects, exams, quizzes, lab reports
- ACCEPT deadline reminders from instructors/LMS

Respond in JSON format:
{
  "isDeadline": boolean,
  "confidence": number (0-100),
  "reasoning": "brief explanation of your decision",
  "extractedData": {
    "courseName": string | null,
    "title": string,
    "description": string,
    "dueDate": "ISO 8601 date" | null,
    "type": "assignment" | "exam" | "project" | "quiz" | "lab" | "reading"
  }
}
`;

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4.5',
    max_tokens: 1000,
    messages: [{
      role: 'user',
      content: prompt
    }]
  });
  
  return JSON.parse(response.content[0].text);
}
```

### 5. Draft Inbox API

**Endpoint**: `GET /api/deadlines/drafts`

**Response**:
```json
{
  "drafts": [
    {
      "id": "uuid",
      "sourceEmail": {
        "from": "prof.nguyen@hust.edu.vn",
        "subject": "Bài tập lớn môn AI - Hạn nộp 15/06",
        "receivedAt": "2026-06-03T10:30:00Z"
      },
      "aiClassification": {
        "confidence": 95,
        "extractedData": {
          "courseName": "Artificial Intelligence",
          "title": "Bài tập lớn môn AI",
          "description": "...",
          "dueDate": "2026-06-15T23:59:00Z",
          "type": "assignment"
        },
        "reasoning": "Clear assignment email from instructor with explicit deadline"
      },
      "status": "pending_review",
      "createdAt": "2026-06-03T10:30:15Z"
    }
  ]
}
```

**Actions**:
```typescript
// Accept draft → Create real deadline
POST /api/deadlines/drafts/{id}/accept

// Reject draft → Mark as false positive
POST /api/deadlines/drafts/{id}/reject
Request: { reason: "spam" | "duplicate" | "not_relevant" }

// Edit draft → Correct extraction
PATCH /api/deadlines/drafts/{id}
Request: { extractedData: { ... } }
```

### 6. Feedback Learning

```typescript
async function learnFromFeedback(userId: string) {
  const feedbacks = await getFeedbacks(userId, { limit: 100 });
  
  if (feedbacks.length < 20) {
    return; // Not enough data yet
  }
  
  // Analyze patterns
  const acceptedDomains = feedbacks
    .filter(f => f.user_action === 'accepted')
    .map(f => extractDomain(f.sourceEmail.from));
  
  const rejectedKeywords = feedbacks
    .filter(f => f.user_action === 'rejected')
    .map(f => extractKeywords(f.sourceEmail.subject));
  
  // Update user's config
  await updateEmailConfig(userId, {
    whitelisted_domains: [...new Set(acceptedDomains)],
    blacklisted_keywords: [...new Set(rejectedKeywords)]
  });
  
  // Adjust AI confidence thresholds based on user's acceptance rate
  const acceptanceRate = feedbacks.filter(f => f.user_action === 'accepted').length / feedbacks.length;
  
  if (acceptanceRate > 0.9) {
    // User accepts most suggestions → lower threshold
    await updateEmailConfig(userId, { ai_confidence_threshold: 60 });
  } else if (acceptanceRate < 0.5) {
    // User rejects many → raise threshold
    await updateEmailConfig(userId, { ai_confidence_threshold: 85 });
  }
}
```

---

## UI/UX Flow

### Setup Flow (First Time)

1. **User navigates to**: `/settings/integrations`
2. **Clicks**: "Connect Email" card
3. **System displays**:
   - Unique email: `deadline.john456@edutrack.app`
   - Copy button (one-click copy)
   - Step-by-step instructions:
     ```
     How to set up auto-forwarding in Gmail:
     1. Open Gmail Settings → Forwarding and POP/IMAP
     2. Click "Add a forwarding address"
     3. Enter: deadline.john456@edutrack.app
     4. Verify the forwarding email (check EduTrack for code)
     5. Create a filter:
        - From: *@hust.edu.vn OR *@instructure.com
        - Has the words: deadline OR assignment OR "bài tập"
        - Forward to: deadline.john456@edutrack.app
     ```
4. **User completes setup** → System shows "Connected" status

### Daily Usage Flow

1. **Instructor sends email** → Auto-forwarded to EduTrack
2. **System processes** → Sends to Draft Inbox
3. **User receives notification**: "1 new deadline waiting for review"
4. **User opens**: `/deadlines/drafts`
5. **Reviews card**:
   - Sees confidence score (95%)
   - Previews extracted data
   - Clicks "Accept" → Deadline added to main list
6. **System learns** → Improves filter for next time

---

## Security & Privacy

### Data Handling
- **Email storage**: Only store metadata (from, subject, date) for 30 days
- **Body content**: Deleted after AI processing, never persisted
- **Attachments**: Not downloaded unless user explicitly requests
- **Encryption**: All email configs encrypted at rest

### User Control
- **Opt-out**: User can disconnect email anytime → stops forwarding
- **Data deletion**: Delete all draft deadlines and email history
- **Export**: Download all email processing logs (GDPR compliance)

### Rate Limiting
- Max 100 emails processed per user per day
- If exceeded → notify user, pause processing
- Prevents abuse/spam attacks

---

## Metrics & Monitoring

### Key Metrics

1. **Filter Effectiveness**:
   - Rejection rate per layer (L1, L2, L3)
   - False positive rate (rejected drafts / total drafts)
   - False negative rate (missed deadlines reported by users)

2. **AI Performance**:
   - Average confidence score
   - Extraction accuracy (% of edits needed)
   - Processing time per email

3. **User Engagement**:
   - % users with email connected
   - Average time to review drafts
   - Acceptance rate (accepted / total drafts)

4. **Learning Effectiveness**:
   - Improvement in acceptance rate over time
   - Reduction in manual edits after 20+ feedbacks

### Alerts

- **High rejection rate** (>50% of emails rejected by AI) → Review filter rules
- **Low confidence emails** accumulating in drafts → Suggest adjusting threshold
- **Zero emails received** for 7 days → Check forwarding setup

---

## Cost Estimation

### AI API Costs (Claude/Gemini)

- **Average email**: 500 tokens input + 200 tokens output = 700 tokens
- **Claude Sonnet 4.5**: $3/M input, $15/M output
- **Cost per classification**: ~$0.00045
- **Per user** (20 emails/week): ~$0.036/month
- **For 10,000 users**: ~$360/month

**Optimization**:
- Cache common patterns (syllabus emails, standard assignment formats)
- Batch processing for similar emails
- Use smaller model (Haiku) for high-confidence cases

### Email Infrastructure

- **Postmark**: $10/month for 10,000 emails
- **SendGrid**: $20/month for 40,000 emails
- **Estimate**: $50/month for 10,000 active users

**Total**: ~$410/month for 10,000 users = $0.04/user/month

---

**Document Version**: 1.0  
**Last Updated**: 2026-06-03  
**Related**: FEATURE_PLAN.md Section 1.4 (Email Parsing)
