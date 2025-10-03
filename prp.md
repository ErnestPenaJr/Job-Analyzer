# Program Requirements Prompt (PRP)

**Project:** Job Application Analyzer - Resume vs Job Description Matcher  
**Version:** 2.0 (Generic/Multi-User)  
**Purpose:** A web application that helps job seekers objectively assess their qualification for positions by comparing their resume and cover letter against job descriptions through multi-perspective scoring analysis.

---

## Executive Summary

**What it does:**
- Analyzes resume + optional cover letter against any job description
- Scores qualification through 10 distinct evaluation perspectives (1-10 scale)
- Identifies gaps, missing skills, and improvement areas
- Generates tailored cover letters without fabrication
- Provides actionable feedback for job seekers

**Core Value Proposition:**
Save time, increase self-awareness, avoid applying to poor-fit roles, improve application materials.

---

## 1. User Personas & Use Cases

### Primary Persona: Active Job Seeker
- **Need:** Objective assessment before applying
- **Pain:** Wasting time on poor-fit applications
- **Goal:** Apply only where 80%+ qualified

### Secondary Persona: Career Transitioner
- **Need:** Understand transferable skills
- **Pain:** Uncertainty about qualification for new domains
- **Goal:** Identify skill gaps and learning paths

### Use Cases
1. Quick check: "Am I qualified?" (Yes/No + score)
2. Deep analysis: "What's missing?" (Gap report)
3. Application prep: "Tailor my cover letter" (Generated content)
4. Batch processing: "Compare against 5 jobs" (v2 feature)

---

## 2. Functional Requirements

### 2.1 Document Ingestion

**Supported Inputs:**

**Job Description:**
- Pasted text (most common)
- File upload: PDF, DOCX, TXT, Markdown
- URL fetch: LinkedIn, Indeed, company career pages (with fallback to manual paste)

**Resume:**
- File upload: PDF, DOCX, TXT
- Supports multi-page, various formats
- Max size: 5MB

**Cover Letter (Optional):**
- File upload or pasted text
- If provided, included in analysis
- If not provided, can be generated

**Parsing Requirements:**
- Extract clean text from PDF/DOCX (preserve structure where possible)
- Normalize whitespace, bullets, headers
- Handle OCR'd/scanned documents (best effort)
- Detect sections: "Requirements", "Responsibilities", "Qualifications", etc.
- Extract metadata: company name, job title, location, posted date

### 2.2 User Preferences (Optional Configuration)

Allow users to set personal constraints/deal-breakers:

**Location Preferences:**
- Excluded locations (e.g., "No CA, NY")
- Required flexibility (e.g., "Must allow remote")
- Max days on-site per week

**Experience Constraints:**
- Max years required (e.g., "I only have 5 years, don't show 10+ year roles")
- Management scope (e.g., "No people management roles")

**Role Type Exclusions:**
- Keywords to avoid (e.g., "manufacturing", "warehouse")
- Role types to skip (e.g., "DevOps-only", "QA-only", "PM-only")

**Tech Stack Preferences:**
- Deal-breaker technologies (e.g., "No COBOL/Mainframe")
- Preferred/required flexibility in stack

**Default Behavior:**
If no preferences set, analyze ALL jobs (show warnings but don't auto-reject).

---

## 3. Analysis Engine

### 3.1 Job Description Understanding

**Extract from JD:**

**Required Skills** (MUST have):
- Programming languages with proficiency level
- Frameworks, libraries, tools
- Methodologies (Agile, TDD, etc.)
- Certifications

**Preferred Skills** (NICE to have):
- Secondary languages/frameworks
- Domain knowledge
- Soft skills

**Experience Requirements:**
- Years of experience (min/max)
- Leadership/management expectations
- Seniority level (Junior, Mid, Senior, Staff, Principal)

**Constraints:**
- Location (city, state, country)
- Work arrangement (on-site/hybrid/remote, days per week)
- Travel requirements
- Visa sponsorship availability

**Role Characteristics:**
- Primary responsibilities (development, architecture, leadership, etc.)
- Tech stack (frontend, backend, full-stack, data, infra)
- Domain/industry
- Company size and stage

**Output Format (JSON):**
```json
{
  "job": {
    "title": "Senior Full Stack Developer",
    "company": "TechCorp Inc.",
    "location": {
      "city": "Austin",
      "state": "TX",
      "remote": "hybrid",
      "days_on_site": 2
    },
    "requirements": {
      "must_have_skills": ["React", "Node.js", "PostgreSQL", "REST APIs", "Git"],
      "nice_to_have_skills": ["TypeScript", "GraphQL", "AWS", "Docker"],
      "years_required": {"min": 5, "max": null},
      "education": "Bachelor's in CS or equivalent experience",
      "certifications": []
    },
    "responsibilities": [
      "Build scalable web applications",
      "Collaborate with product and design teams",
      "Mentor junior developers"
    ],
    "tech_stack": {
      "primary": ["React", "Node.js", "PostgreSQL"],
      "secondary": ["Redis", "Kafka", "Kubernetes"]
    },
    "role_type": "full_stack_development",
    "seniority": "senior",
    "management_required": false
  }
}
```

### 3.2 Resume Understanding

**Extract from Resume:**

**Skills Inventory:**
- Programming languages (with years of experience if stated)
- Frameworks, tools, platforms
- Databases, cloud services
- Soft skills (leadership, communication, etc.)

**Experience Timeline:**
- Total years of professional experience
- Years per technology/skill (inferred from job dates + descriptions)
- Roles held (Developer, Lead, Manager, etc.)
- Industries/domains worked in

**Projects & Achievements:**
- Notable projects with tech stack
- Quantifiable achievements
- Open source contributions, publications

**Education & Certifications:**
- Degrees, institutions
- Certifications, courses

**Work Preferences (if stated):**
- Desired location/work arrangement
- Career objectives

**Output Format (JSON):**
```json
{
  "candidate": {
    "skills": {
      "languages": [
        {"name": "JavaScript", "years": 6, "proficiency": "expert"},
        {"name": "Python", "years": 3, "proficiency": "intermediate"}
      ],
      "frameworks": ["React", "Express", "Django", "jQuery"],
      "tools": ["Git", "Docker", "Jenkins", "Jira"],
      "databases": ["PostgreSQL", "MySQL", "MongoDB"],
      "cloud": ["AWS", "Azure"],
      "soft_skills": ["team leadership", "mentoring", "agile methodologies"]
    },
    "experience": {
      "total_years": 7,
      "current_seniority": "senior",
      "management_experience": false,
      "domains": ["fintech", "healthcare", "e-commerce"]
    },
    "education": {
      "degrees": ["BS Computer Science, University of Texas"],
      "certifications": ["AWS Certified Developer"]
    },
    "preferences": {
      "remote": true,
      "willing_to_relocate": false
    }
  }
}
```

---

## 4. Scoring System

### 4.1 Core Principle: Multi-Perspective Evaluation

**Why 10 iterations?**
Different hiring managers prioritize different aspects. By evaluating from 10 distinct perspectives and averaging, we:
- Reduce single-dimension bias
- Capture holistic qualification
- Identify consistent strengths/weaknesses

### 4.2 Dynamic Iteration Generation

**Instead of hardcoded weights, dynamically generate 10 perspectives based on the JD:**

**Perspective 1: Core Technical Skills**
- Weight by must-have technologies in JD
- Highest weight to primary stack
- Example: If JD emphasizes React + Node.js, score heavily on those

**Perspective 2: Extended Technical Skills**
- Include nice-to-have skills
- Secondary frameworks, tools
- Bonus for exceeding requirements

**Perspective 3: Experience Depth**
- Years of experience alignment
- Seniority level match
- Career progression trajectory

**Perspective 4: Domain Expertise**
- Industry/domain overlap
- Relevant project experience
- Transferable knowledge

**Perspective 5: Role Fit**
- Responsibilities match (IC vs Lead vs Manager)
- Work style (independent vs collaborative)
- Company stage fit (startup vs enterprise)

**Perspective 6: Learning Agility**
- Evidence of skill acquisition
- Transitions to new technologies
- Breadth of tech exposure

**Perspective 7: Keyword Match (Strict)**
- Binary: has exact required skills or not
- Penalty for missing must-haves
- Reward for having all nice-to-haves

**Perspective 8: Constraint Compatibility**
- Location/remote match
- Work arrangement fit
- Availability alignment

**Perspective 9: Cultural/Soft Skills**
- Leadership, communication, collaboration
- Methodologies (Agile, TDD)
- Team dynamics

**Perspective 10: Holistic Balance**
- Equal weighting across all dimensions
- "Generalist hiring manager" view
- Safety check against over-specialization bias

### 4.3 Scoring Algorithm

**For each perspective:**

1. **Identify relevant factors** from JD (e.g., "Perspective 1 cares about React, Node.js, PostgreSQL")

2. **Check candidate match** for each factor:
   - Full match (has skill + sufficient experience) = 1.0
   - Partial match (has skill but less experience) = 0.5-0.9
   - Transferable skill (related but not exact) = 0.3-0.6
   - No match = 0.0

3. **Calculate sub-scores:**
   ```python
   for factor in perspective_factors:
       match_level = check_candidate_match(factor, candidate)
       sub_score += weight[factor] * match_level
   
   # Normalize to 0-1 range
   normalized = sub_score / sum(weights)
   
   # Map to 1-10 scale
   perspective_score = 1 + (normalized * 9)
   ```

4. **Store iteration result**

**After 10 iterations:**

```python
final_score = sum(iteration_scores) / 10
# Round to 1 decimal place
final_score = round(final_score, 1)
```

### 4.4 Validation Re-Evaluation

**If final_score >= 8.0:**
- Run ONE additional evaluation with slightly perturbed weights (±5-10% random)
- Calculate delta: `|re_eval_score - final_score|`
- If delta > 0.5: Flag as "unstable" and show both scores
- If delta ≤ 0.5: Confirm score is stable

**Purpose:** Reduce false positives from edge cases or overfitting.

### 4.5 Threshold Interpretation

| Score Range | Interpretation | Recommendation |
|-------------|----------------|----------------|
| 9.0 - 10.0 | Excellent fit | Strongly apply |
| 8.0 - 8.9 | Good fit | Apply with confidence |
| 7.0 - 7.9 | Moderate fit | Apply if interested; highlight transferable skills |
| 6.0 - 6.9 | Marginal fit | Consider after skill development |
| 5.0 - 5.9 | Weak fit | Not recommended unless willing to learn significantly |
| 1.0 - 4.9 | Poor fit | Look for better-aligned roles |

---

## 5. Stop Conditions & Warnings

### 5.1 Philosophy Change: Guidance, Not Gatekeeping

**Old approach:** Hard rejections based on rigid rules  
**New approach:** Tiered warnings based on user preferences + objective analysis

### 5.2 Scoring-Based Guidance

**Automatic Messages:**

- **Score < 6.0**: "Based on analysis, this role may not be a strong fit. Consider roles better aligned with your current skills."
- **Score 6.0-7.9**: "You meet some but not all requirements. Consider applying if you're willing to learn on the job."
- **Score 8.0+**: "You appear well-qualified. Proceed with application."

### 5.3 User Preference Warnings (Optional)

**Only show if user has set preferences AND job violates them:**

Example: User set "No manufacturing" → Job contains "plant operations"
```
⚠️ Preference Warning: This job matches your excluded keyword "manufacturing"
```

Example: User set "Max 3 days on-site" → Job requires 5 days
```
⚠️ Location Warning: This role requires 5 days/week on-site, exceeding your preference of 3 days maximum
```

**User can dismiss warnings or adjust preferences.**

### 5.4 Objective Red Flags (Show but don't block)

**Experience Mismatch:**
```
⚠️ Experience Gap: Role requires 8+ years; you have 5 years
```

**Critical Skill Missing:**
```
⚠️ Missing Core Skill: Role requires "Kubernetes" expertise (not found in resume)
```

**Tech Stack Mismatch:**
```
⚠️ Tech Stack Alert: Role uses "COBOL/Mainframe"; you have no mainframe experience
```

**Role Type Mismatch:**
```
⚠️ Role Type: This is primarily a QA/Testing position; your background is in development
```

**Always allow user to proceed** - system provides information, not barriers.

---

## 6. Gap Analysis & Recommendations

### 6.1 Skills Gap Report

**Output:**
```json
{
  "missing_required_skills": [
    {
      "skill": "Kubernetes",
      "importance": "high",
      "alternatives_you_have": ["Docker (related)"],
      "learning_resources": ["kubernetes.io tutorial", "Udemy course link"]
    }
  ],
  "missing_preferred_skills": [
    {
      "skill": "GraphQL",
      "importance": "medium",
      "would_boost_score_by": 0.4
    }
  ],
  "experience_gaps": [
    {
      "area": "Years of experience",
      "required": 7,
      "you_have": 5,
      "impact": "May be viewed as less experienced"
    }
  ],
  "strengths": [
    "Strong React experience exceeds requirements",
    "Node.js expertise aligns perfectly",
    "Relevant e-commerce domain experience"
  ]
}
```

### 6.2 Actionable Recommendations

**Short-term (before applying):**
- "Add 'Docker' to resume if you've used it in projects"
- "Quantify your React experience (e.g., 'Built 10+ production apps')"
- "Highlight your AWS certification in summary section"

**Medium-term (1-3 months):**
- "Consider taking a Kubernetes course to fill critical gap"
- "Contribute to open-source GraphQL project to gain experience"
- "Build a portfolio project showcasing full-stack capabilities"

**Long-term (3-6 months):**
- "Pursue AWS Solutions Architect certification"
- "Transition to more senior IC role to meet experience threshold"

---

## 7. Cover Letter Generation

### 7.1 Trigger Conditions

**Only offer cover letter generation if:**
- Final score ≥ 7.0 (at least moderate fit)
- User provides existing cover letter OR requests generation from scratch

### 7.2 Generation Rules (CRITICAL)

**Absolute Rules:**
1. **NO FABRICATION**: Only include skills/experience explicitly in the resume
2. **NO EXAGGERATION**: If resume says "1 year Python," don't claim "extensive Python expertise"
3. **NO ASSUMPTIONS**: Don't infer skills from related ones (e.g., knows React → claims Next.js)
4. **VERIFICATION**: Cross-reference every claim against resume JSON

### 7.3 Letter Structure

```markdown
[Today's Date in user's timezone]

[Hiring Manager/Company Name]

Dear Hiring Manager,

**Paragraph 1: Opening**
- Reference specific role and company
- Brief statement of interest
- High-level qualification summary (1-2 sentences)

**Paragraph 2: Technical Fit**
- Match 2-3 key required skills to resume experience
- Cite specific projects/achievements
- Quantify where possible

**Paragraph 3: Relevant Experience**
- Highlight domain/industry overlap
- Mention complementary skills
- Show understanding of role responsibilities

**Paragraph 4: Motivation & Fit**
- Why this company/role
- How your goals align
- What you bring beyond technical skills

**Paragraph 5: Closing**
- Express enthusiasm
- Call to action (interview request)
- Thank them for consideration

Sincerely,
[Candidate Name]
```

### 7.4 LLM Prompt Template

```
You are generating a cover letter for a job application. 

STRICT RULES:
- Use ONLY information from the candidate's resume (provided as JSON)
- Do NOT invent, exaggerate, or assume any skills or experience
- If the resume doesn't mention a required skill, DO NOT claim the candidate has it
- Cross-check every statement against the resume_json

Inputs:
- candidate_resume_json: {candidate_json}
- job_description_json: {jd_json}
- existing_cover_letter (if provided): {cover_letter_text}
- today_date: {date}

Task:
Generate a professional, tailored cover letter (~350-400 words) that:
1. Highlights genuine matches between resume and job requirements
2. Emphasizes projects/achievements relevant to the role
3. Shows enthusiasm and cultural fit
4. Uses today's date: {date}
5. NEVER fabricates qualifications

Output:
Return the cover letter as plain text markdown.
```

### 7.5 Verification Step

**After generation:**
- Parse generated letter for skill claims
- Check each claim against resume JSON
- Flag any suspicious claims for review
- Show user: "Verify this letter before using - ensure all claims are accurate"

---

## 8. User Interface (UI/UX)

### 8.1 Layout: 3-Column Responsive Design

**Column 1: Inputs** (collapsible on mobile)
- Drag-and-drop file upload zones
- Text paste areas
- URL input for JD
- User preferences panel (optional)

**Column 2: Analysis Results** (main focus)
- Score meter (1-10 visual gauge)
- Iteration breakdown (expandable table)
- Gap analysis
- Warnings/flags
- Keyword match visualization

**Column 3: Actions** (sidebar)
- Export PDF/Markdown buttons
- Generate Cover Letter (if eligible)
- Save Analysis (for logged-in users)
- Share Link (optional)

### 8.2 Key UI Components

**Score Visualization:**
```
┌──────────────────────────────┐
│  Your Qualification Score    │
│                               │
│    ████████░░ 8.2/10         │
│                               │
│  Good Fit - Apply with       │
│  Confidence                   │
└──────────────────────────────┘
```

**Iteration Breakdown (Expandable Table):**
```
┌────────────────────────────────────────┐
│ Scoring Iterations          [Show All] │
├────────────────────────────────────────┤
│ 1. Core Technical Skills        8.5    │
│ 2. Extended Technical Skills    7.8    │
│ 3. Experience Depth             8.0    │
│ 4. Domain Expertise             8.7    │
│ ... (click to see all 10)              │
├────────────────────────────────────────┤
│ Final Average:                  8.2    │
│ Re-evaluation:                  8.3 ✓  │
└────────────────────────────────────────┘
```

**Gap Analysis Accordion:**
```
▼ Missing Required Skills (2)
  ⚠️ Kubernetes - High Priority
     You have: Docker (related)
     Suggestion: Take k8s course [link]
  
  ⚠️ GraphQL - Medium Priority
     Would boost score by: 0.4 points
     Suggestion: Build sample project

▼ Experience Gaps (1)
  ℹ️ 7 years required, you have 5
     Impact: May need to emphasize rapid growth

▼ Your Strengths (4)
  ✓ Strong React expertise (exceeds requirements)
  ✓ Relevant e-commerce domain experience
  ...
```

**Keyword Match Heatmap:**
```
Required Skills Match:  7/10 ███████░░░ 70%
Preferred Skills Match: 4/8  █████░░░░░ 50%
Overall Keyword Match:  11/18 ██████░░░░ 61%

Matched: React, Node.js, PostgreSQL, Git, Agile, AWS, REST
Missing: Kubernetes, GraphQL, TypeScript
```

### 8.3 Accessibility Requirements

- **WCAG 2.1 AA compliant**
- Keyboard navigation (Tab, Enter, Esc)
- Screen reader compatible (ARIA labels)
- High contrast mode support
- Focus indicators on interactive elements
- Alt text for all visual score indicators
- Skip-to-content links

### 8.4 Mobile Responsive

- Stack columns vertically on <768px screens
- Touch-friendly upload zones
- Collapsible sections to reduce scrolling
- Bottom-anchored action buttons

---

## 9. Technical Architecture

### 9.1 System Components

```
┌─────────────┐
│   Browser   │
└──────┬──────┘
       │
┌──────▼──────────────────────┐
│   Frontend (React + TS)     │
│   - File upload UI          │
│   - Results visualization   │
│   - Export functionality    │
└──────┬──────────────────────┘
       │ REST API
┌──────▼──────────────────────┐
│   Backend (Node.js/Python)  │
│   - Document parser         │
│   - Analysis orchestrator   │
│   - LLM integration         │
└──────┬──────────────────────┘
       │
   ┌───┴───┐
   │       │
┌──▼───┐ ┌─▼──────┐
│ LLM  │ │ Storage│
│ API  │ │ (S3)   │
└──────┘ └────────┘
```

### 9.2 Technology Stack

**Frontend:**
- React 18+ with TypeScript
- Tailwind CSS for styling
- shadcn/ui component library
- React Hook Form for inputs
- Recharts for score visualizations
- React PDF for export

**Backend:**
- Node.js (Express/Fastify) OR Python (FastAPI)
- Document parsers:
  - `pdf-parse` or `pdfjs-dist` for PDF
  - `mammoth` for DOCX
  - `marked` for Markdown
- LLM SDK: OpenAI, Anthropic, or compatible
- Session management: Redis or JWT

**Storage:**
- Transient: In-memory for demo/free tier
- Persistent: AWS S3, Cloudflare R2, or similar
- Database: PostgreSQL (for user accounts, saved analyses)

**Infrastructure:**
- Hosting: Vercel, Netlify (frontend) + Railway, Fly.io (backend)
- CDN: Cloudflare
- Rate limiting: Upstash Redis
- Monitoring: Sentry, LogRocket

### 9.3 API Design

**Base URL:** `https://api.jobanalyzer.app/v1`

#### POST `/analyze`

**Request:**
```json
{
  "job_description": {
    "text": "string (if pasted)",
    "file_id": "uuid (if uploaded)",
    "url": "string (if fetched)"
  },
  "resume": {
    "text": "string",
    "file_id": "uuid"
  },
  "cover_letter": {
    "text": "string (optional)",
    "file_id": "uuid (optional)"
  },
  "user_preferences": {
    "excluded_keywords": ["manufacturing", "warehouse"],
    "max_days_onsite": 3,
    "min_remote_days": 2,
    "excluded_locations": ["CA", "NY"],
    "max_years_required": null
  }
}
```

**Response:**
```json
{
  "analysis_id": "uuid",
  "scorecard": {
    "iterations": [8.5, 7.8, 8.0, 8.7, 8.1, 7.9, 8.4, 8.2, 8.3, 8.0],
    "final_score": 8.2,
    "re_evaluation": {
      "score": 8.3,
      "delta": 0.1,
      "stable": true
    }
  },
  "gaps": {
    "missing_required": [
      {
        "skill": "Kubernetes",
        "importance": "high",
        "alternatives": ["Docker"],
        "learning_resources": ["https://k8s.io"]
      }
    ],
    "missing_preferred": [...],
    "experience_gaps": [...],
    "strengths": [...]
  },
  "keywords": {
    "required_match": {"matched": ["React", "Node.js"], "missing": ["Kubernetes"]},
    "preferred_match": {"matched": ["AWS"], "missing": ["GraphQL"]},
    "match_percentage": 65
  },
  "warnings": [
    {
      "type": "user_preference",
      "severity": "info",
      "message": "Job requires 4 days on-site, your preference is 3 days max"
    }
  ],
  "recommendation": "good_fit",
  "can_generate_cover_letter": true
}
```

#### POST `/cover-letter`

**Request:**
```json
{
  "analysis_id": "uuid",
  "existing_cover_letter": "string (optional)",
  "preferences": {
    "tone": "professional|enthusiastic|formal",
    "length": "short|medium|long",
    "emphasis": ["technical_skills", "domain_experience", "leadership"]
  }
}
```

**Response:**
```json
{
  "cover_letter": "string (markdown)",
  "verification_warnings": [
    "Verify that claim about 'React expertise' matches your resume"
  ],
  "claimed_skills": ["React", "Node.js", "AWS"],
  "date_generated": "2025-10-03"
}
```

#### GET `/export/{analysis_id}`

**Query Params:** `?format=pdf|markdown|json`

**Response:** Binary file download or JSON

---

## 10. Scoring Implementation Details

### 10.1 Skill Matching Algorithm

```python
def match_skill(candidate_skills, required_skill):
    """
    Returns a score 0.0-1.0 indicating match quality
    """
    # Exact match
    if required_skill.lower() in [s.lower() for s in candidate_skills]:
        return 1.0
    
    # Synonym match
    synonyms = get_synonyms(required_skill)  # e.g., "Node.js" -> ["NodeJS", "Node"]
    if any(syn in candidate_skills for syn in synonyms):
        return 1.0
    
    # Related skill (transferable)
    related = get_related_skills(required_skill)  # e.g., "React" -> ["Vue", "Angular"]
    if any(rel in candidate_skills for rel in related):
        return 0.6
    
    # Family match (weaker)
    family = get_skill_family(required_skill)  # e.g., "PostgreSQL" -> ["MySQL", "MongoDB"]
    if any(fam in candidate_skills for fam in family):
        return 0.4
    
    return 0.0
```

### 10.2 Experience Calculation

```python
def calculate_years(candidate, skill):
    """
    Conservative estimation of years with a skill
    """
    # Explicit mention in resume
    if skill in candidate.years_by_skill:
        return candidate.years_by_skill[skill]
    
    # Infer from job history
    years = 0
    for job in candidate.jobs:
        if skill in job.technologies:
            years += job.duration_years
    
    # Cap at total experience
    return min(years, candidate.total_years)
```

### 10.3 Dynamic Weight Generation

```python
def generate_perspective_weights(jd):
    """
    Create 10 distinct weight sets based on JD priorities
    """
    weights = []
    
    # Perspective 1: Core technical skills
    core_weights = {}
    for skill in jd.required_skills[:5]:  # Top 5 required
        core_weights[skill] = 0.15
    core_weights['experience_years'] = 0.15
    weights.append(normalize_weights(core_weights))
    
    # Perspective 2: Extended technical skills
    extended_weights = {}
    for skill in jd.required_skills + jd.preferred_skills[:3]:
        extended_weights[skill] = 0.10
    extended_weights['breadth'] = 0.20
    weights.append(normalize_weights(extended_weights))
    
    # ... (generate remaining 8 perspectives)
    
    return weights
```

### 10.4 Scoring Each Perspective

```python
def score_perspective(candidate, jd, weights):
    """
    Calculate score for one perspective (1-10 scale)
    """
    sub_scores = {}
    
    for factor, weight in weights.items():
        if factor == 'experience_years':
            # Normalize years: 0 years = 0, JD requirement = 1.0
            required_years = jd.years_required or 5
            candidate_years = candidate.total_years
            normalized = min(candidate_years / required_years, 1.0)
            sub_scores[factor] = normalized
        
        elif factor in ['skill', 'framework', 'tool']:
            # Use skill matching
            match = match_skill(candidate.skills, factor)
            sub_scores[factor] = match
        
        elif factor == 'domain':
            # Domain overlap
            overlap = len(set(candidate.domains) & set(jd.domains))
            normalized = overlap / max(len(jd.domains), 1)
            sub_scores[factor] = normalized
        
        # ... (other factors)
    
    # Weighted sum
    total = sum(weight * sub_scores.get(factor, 0) for factor, weight in weights.items())
    
    # Map to 1-10 scale
    perspective_score = 1 + (total * 9)
    
    return round(perspective_score, 1)
```

---

## 11. Data Privacy & Security

### 11.1 Data Handling

**Transient Storage (Default for Anonymous Users):**
- Documents stored in-memory during analysis
- Automatic deletion after 1 hour or when session ends
- No logs of document content
- Generated cover letters not saved

**Persistent Storage (Opt-in for Registered Users):**
- Encrypted document storage (AES-256)
- User can delete any/all documents anytime
- Retention period: User-controlled (default 30 days)
- Export all data (GDPR compliance)

### 11.2 PII Protection

**Automatic Redaction (Optional):**
- Offer to redact phone, email, address from resume before analysis
- Preserve for user's own records but not sent to LLM

**Sharing/Export:**
- Default: Redact PII when sharing analysis link
- User toggle: Include/exclude PII in exports

### 11.3 Security Measures

**Input Sanitization:**
- Strip HTML/JavaScript from uploaded documents
- Validate file types (whitelist: PDF, DOCX, TXT, MD)
- Max file size: 5MB
- Virus scanning for uploads (ClamAV or cloud service)

**API Security:**
- Rate limiting: 10 requests/hour for anonymous, 100/hour for registered
- CORS: Whitelist only app domain
- HTTPS only
- JWT authentication for registered users
- API key rotation

**LLM Safety:**
- Content filtering on inputs (block harmful content)
- Output validation (check for PII leakage)
- Prompt injection detection

### 11.4 Compliance

**GDPR:**
- Clear consent for data processing
- Right to access (export data)
- Right to deletion (delete all button)
- Data portability (JSON export)

**CCPA:**
- Privacy policy disclosure
- Opt-out of data sale (not applicable - no data sold)
- Transparency in data usage

---

## 12. Performance & Scalability

### 12.1 Performance Targets

| Metric | Target | Measurement |
|--------|--------|-------------|
| Document parsing | <2s | 95th percentile |
| Analysis (full 10 iterations) | <5s | 95th percentile |
| Cover letter generation | <8s | 95th percentile |
| API response time | <3s | p95 |
| Frontend initial load | <2s | Lighthouse score >90 |

### 12.2 Optimization Strategies

**Document Parsing:**
- Lazy loading: Parse on-demand, not on upload
- Caching: Cache parsed documents for re-analysis
- Parallel processing: Parse JD + Resume concurrently

**Scoring:**
- Batch LLM calls where possible
- Cache frequently-analyzed job descriptions
- Pre-compute skill synonym mappings

**LLM Usage:**
- Use smaller models for extraction (GPT-3.5, Claude Haiku)
- Use larger models only for generation (GPT-4, Claude Opus)
- Stream responses for cover letter (show progress)

### 12.3 Scalability

**Horizontal Scaling:**
- Stateless backend (can add instances)
- Load balancer (AWS ALB, Cloudflare)
- Async job processing (Bull, Celery) for slow operations

**Cost Management:**
- LLM request batching
- Caching at multiple levels (Redis, CDN)
- Rate limiting to prevent abuse
- Tiered pricing (free: 5 analyses/day, pro: unlimited)

---

## 13. Testing Strategy

### 13.1 Unit Tests

**Document Parser:**
- Test with various PDF formats (scanned, native)
- Test with DOCX (different Word versions)
- Test with malformed files
- Test with empty/minimal resumes

**Skill Matching:**
- Test exact matches
- Test synonyms (React.js vs ReactJS)
- Test related skills (React vs Vue)
- Test no-match cases

**Scoring:**
- Test each perspective independently
- Test weight normalization
- Test edge cases (0 years, 20+ years)
- Test score range (ensure 1-10)

### 13.2 Integration Tests

**Full Analysis Flow:**
- Upload JD + Resume → Get scored analysis
- Trigger re-evaluation for score ≥8.0
- Generate cover letter
- Export PDF/Markdown

**API Endpoints:**
- Test all endpoints with valid/invalid inputs
- Test authentication/authorization
- Test rate limiting
- Test error handling

### 13.3 End-to-End Tests

**User Journeys:**
1. Anonymous user: Upload → Analyze → Export
2. Registered user: Upload → Analyze → Save → Re-analyze later
3. User with preferences: Set preferences → Analyze → See warnings
4. High score user: Analyze → Generate cover letter → Export

### 13.4 Acceptance Tests

**AT-1: Perfect Match Candidate**
- Input: Resume with ALL required skills + sufficient experience
- Expected: Score ≥9.0, "Excellent fit", no warnings
- Result: Pass/Fail

**AT-2: Partial Match Candidate**
- Input: Resume with 60% required skills, 3/5 years experience
- Expected: Score 6.5-7.5, "Moderate fit", skill gaps listed
- Result: Pass/Fail

**AT-3: Poor Match Candidate**
- Input: Resume with <30% skill overlap
- Expected: Score <6.0, "Weak fit", extensive gap list
- Result: Pass/Fail

**AT-4: User Preference Warning**
- Input: User sets "No CA", JD location = "San Francisco, CA"
- Expected: Warning displayed, analysis continues
- Result: Pass/Fail

**AT-5: No Fabrication in Cover Letter**
- Input: Resume lacks "Django", JD requires "Django"
- Expected: Generated letter does NOT mention Django
- Result: Pass/Fail

**AT-6: Export Functionality**
- Input: Completed analysis
- Expected: PDF export includes all sections, readable format
- Result: Pass/Fail

---

## 14. Error Handling & Edge Cases

### 14.1 Document Parsing Failures

**Scenario:** PDF is corrupted/unreadable
**Handling:**
- Show error: "Unable to parse document. Please try a different format or paste text manually."
- Offer alternative: Text paste box
- Log error (without content) for debugging

**Scenario:** Resume is in a foreign language
**Handling:**
- Detect language (use language detection library)
- If non-English: "We currently support English resumes only. Consider translating."
- (v2: Add multi-language support)

### 14.2 LLM API Failures

**Scenario:** API timeout or error
**Handling:**
- Fallback: Use rule-based scoring only (keyword matching, years calculation)
- Show banner: "Enhanced analysis unavailable. Showing basic analysis."
- Retry: Attempt 1 retry with exponential backoff
- Graceful degradation: Some features unavailable (e.g., cover letter generation)

### 14.3 Edge Cases

**Empty/Minimal Resume:**
- If resume <100 words: Warning "Resume seems very short. Results may be inaccurate."
- If no skills detected: Error "Unable to extract skills. Please ensure resume includes technical skills section."

**Very Long Documents:**
- If >10,000 words: Warning "Large document detected. Analysis may be slower."
- Truncate to token limit: Keep first + last sections, summarize middle

**Ambiguous Job Descriptions:**
- If JD lacks clear requirements: "This job description is vague. Scoring may be less accurate."
- Prompt user to add additional context

**Conflicting Information:**
- If JD says "5 years required" but also "entry-level": Flag as inconsistent
- Show both pieces of info, let user interpret

---

## 15. Deployment & Operations

### 15.1 Environments

**Development:**
- Local Docker Compose setup
- Mock LLM responses (faster testing)
- In-memory storage only

**Staging:**
- Mirrors production (smaller scale)
- Real LLM API (separate key)
- S3 bucket for testing
- Test domain: staging.jobanalyzer.app

**Production:**
- Multi-region deployment (US-East, US-West, EU)
- Auto-scaling (min 2, max 10 instances)
- CDN for static assets
- Production LLM API key
- Domain: jobanalyzer.app

### 15.2 Monitoring

**Application Metrics:**
- Request rate, latency (p50, p95, p99)
- Error rate by endpoint
- LLM API usage and costs
- User sign-ups, analysis count
- Conversion rate (analyze → generate cover letter)

**Infrastructure Metrics:**
- CPU, memory usage
- Disk I/O (for file storage)
- Network bandwidth
- Database connections

**Alerting:**
- Error rate >5% for 5min → Page on-call
- Latency p95 >10s → Slack alert
- LLM API down → Immediate page
- Cost anomaly (>$100/hour) → Email alert

### 15.3 Logging

**Structured Logging:**
```json
{
  "timestamp": "2025-10-03T12:34:56Z",
  "level": "info",
  "service": "analyzer",
  "endpoint": "/analyze",
  "analysis_id": "uuid",
  "duration_ms": 4523,
  "score": 8.2,
  "user_id": "uuid or 'anonymous'",
  "llm_tokens": 3421,
  "error": null
}
```

**Log Retention:**
- Debug logs: 7 days
- Info logs: 30 days
- Error logs: 90 days
- No document content logged (only metadata)

### 15.4 CI/CD Pipeline

```
1. Code Push (GitHub)
   ↓
2. Automated Tests (GitHub Actions)
   ├─ Unit tests
   ├─ Integration tests
   └─ Linting
   ↓
3. Build & Package (Docker)
   ↓
4. Deploy to Staging (Auto)
   ↓
5. Smoke Tests on Staging
   ↓
6. Manual Approval
   ↓
7. Deploy to Production (Blue-Green)
   ↓
8. Health Checks
   ↓
9. Monitor for 1 hour (Canary)
```

---

## 16. User Documentation

### 16.1 User Guide Sections

**Getting Started:**
- How to upload documents
- Understanding your score
- Reading gap analysis
- Setting preferences

**Best Practices:**
- Ensure resume is up-to-date
- Use detailed job descriptions
- Review warnings carefully
- Verify generated cover letters

**FAQ:**
- "Why did I get a low score?"
- "Are my documents stored?"
- "Can I edit the generated cover letter?"
- "What if the analysis seems wrong?"

**Troubleshooting:**
- "My PDF won't upload"
- "Analysis is taking too long"
- "I disagree with the score"

### 16.2 Help Content (In-App)

**Tooltips:**
- Hover over score: "This is an average of 10 different evaluation perspectives"
- Hover over gap: "Suggestions to improve your fit for this role"

**Contextual Help:**
- "Upload Your Resume" section: Link to "What makes a good resume?"
- "Preferences" section: "Learn how preferences affect analysis"

---

## 17. Subscription Model & Monetization

### 17.1 Pricing Strategy Philosophy

**Target Market:** Active job seekers who value data-driven career decisions  
**Price Positioning:** Premium value (saves time, increases interview rate)  
**Psychology:** Free tier shows value → converts to paid for serious job search

### 17.2 Subscription Tiers

#### **FREE TIER** (Freemium Gateway)
**Price:** $0/forever  
**Target:** Casual explorers, low-volume users  
**Limits:**
- 3 analyses per month (resets on 1st)
- Basic scoring (10 iterations + final average)
- Gap analysis (missing skills only)
- View results only (no save/export)
- Community support (FAQ, docs)

**Features Included:**
- ✅ Upload resume + JD
- ✅ 10-iteration scoring
- ✅ Final qualification score
- ✅ Missing skills list
- ✅ Basic keyword match
- ❌ No cover letter generation
- ❌ No PDF/Markdown export
- ❌ No save history
- ❌ No batch compare

**Conversion Strategy:**
- Banner after 3rd analysis: "Upgrade to continue analyzing"
- Show preview of Pro features (blurred)
- 7-day trial offer for first-time visitors

---

#### **STARTER TIER** ($9.99/month or $89/year)
**Price:** $9.99/mo or $89/yr (save $31/year = 26% discount)  
**Target:** Active job seekers (applying to 10-20 jobs/month)  
**Best For:** Individual contributors, recent grads, career transitioners

**Limits:**
- 50 analyses per month
- 10 cover letter generations per month
- 100 MB storage

**Features:**
- ✅ Everything in Free
- ✅ **Cover letter generation** (AI-powered, no fabrication)
- ✅ **PDF & Markdown export**
- ✅ **Save up to 20 analyses** (dashboard access)
- ✅ **Enhanced gap analysis** (with learning resources)
- ✅ **Batch compare** (1 resume vs 3 jobs side-by-side)
- ✅ **Email support** (48-hour response)
- ✅ **Browser extension** (analyze from LinkedIn/Indeed)

**Value Proposition:**
- Save 10+ hours per job search
- Apply with confidence to right-fit roles
- Professional cover letters in seconds

---

#### **PRO TIER** ($24.99/month or $199/year) 🔥 MOST POPULAR
**Price:** $24.99/mo or $199/yr (save $100/year = 33% discount)  
**Target:** Serious job seekers, senior professionals, frequent job changers  
**Best For:** Anyone in active job search mode (3-6 month campaigns)

**Limits:**
- **Unlimited analyses**
- **Unlimited cover letter generations**
- 1 GB storage

**Features:**
- ✅ Everything in Starter
- ✅ **Unlimited analyses & cover letters**
- ✅ **Save unlimited analyses** (organized by job, company, date)
- ✅ **Advanced batch compare** (1 resume vs 10 jobs)
- ✅ **Resume optimizer** (AI suggestions to improve your resume)
- ✅ **Interview prep insights** (predict interview questions based on JD)
- ✅ **Salary insights** (estimated range based on role/location)
- ✅ **Application tracking** (track applied, interviewing, rejected, offers)
- ✅ **Skills gap roadmap** (personalized learning path)
- ✅ **Priority email support** (24-hour response)
- ✅ **Resume templates** (ATS-friendly, modern designs)
- ✅ **Version history** (track resume changes over time)

**Exclusive Features:**
- 📊 **Analytics dashboard** (see your job search trends)
- 🎯 **Smart job recommendations** (AI suggests roles based on your profile)
- 📧 **Weekly digest** (summary of analyses, trends, tips)
- 🔔 **Alerts** (notify when saved jobs update or expire)

**Value Proposition:**
- Land a job 50% faster (based on user surveys)
- Increase interview rate by 40%
- All-in-one job search command center

---

#### **CAREER TIER** ($49.99/month or $399/year) 💼 POWER USERS
**Price:** $49.99/mo or $399/yr (save $200/year = 33% discount)  
**Target:** Executives, senior leaders, career coaches  
**Best For:** High-stakes job searches, consulting multiple clients

**Limits:**
- **Unlimited everything**
- 10 GB storage
- Up to 5 resume profiles (manage multiple roles/personas)

**Features:**
- ✅ Everything in Pro
- ✅ **Multiple resume profiles** (e.g., "Software Engineer Resume" vs "Manager Resume")
- ✅ **Career coaching AI chat** (ask career questions, get personalized advice)
- ✅ **Network insights** (LinkedIn connection analysis - who can refer you)
- ✅ **Offer negotiation guidance** (AI-powered salary negotiation scripts)
- ✅ **Executive resume review** (human expert review - 1x per month)
- ✅ **Priority phone/video support** (scheduled calls)
- ✅ **Custom branding** (white-label exports for consultants)
- ✅ **API access** (integrate with your tools - 1000 calls/month)
- ✅ **Early access** (beta features, new tools)

**Exclusive Features:**
- 🤝 **Referral network mapping** (find mutual connections at target companies)
- 📞 **Live coaching session** (30 min/month with career expert)
- 🎓 **Masterclass library** (video courses on interviewing, negotiation, etc.)
- 📈 **Career trajectory analysis** (predict future role progression)

**Value Proposition:**
- Executive-level career management
- Land $20K+ higher offers through negotiation
- Perfect for consultants managing multiple client resumes

---

### 17.3 Add-Ons (À La Carte)

For users who want specific features without full tier upgrade:

**Resume Professional Review** - $29 one-time
- Human expert reviews your resume
- Detailed feedback document
- 1 round of revisions
- 3-day turnaround

**Cover Letter Package (10 credits)** - $14.99
- Generate 10 cover letters
- No monthly subscription needed
- Credits never expire
- Perfect for low-volume users

**Priority Analysis (1 credit)** - $4.99
- Skip the queue (instant results)
- Enhanced accuracy (use GPT-4 instead of 3.5)
- Great for urgent applications

**Extended Storage (10 GB)** - $4.99/month
- Add-on to any tier
- For users with extensive job search history

**API Access (Pro)** - $19.99/month
- 5,000 API calls/month
- Access to all endpoints
- For developers, researchers

---

### 17.4 Special Offers & Promotions

**Student Discount** - 50% off any tier
- Verify with .edu email or student ID
- Valid for 4 years
- Helps recent grads in first job search

**Career Transition Support** - 3 months Pro for $49
- For laid-off workers (honor system)
- Show we care during tough times
- Builds brand loyalty

**Referral Program** - Give 1 month, Get 1 month
- Refer a friend → both get 1 month free
- Unlimited referrals
- Applies to Starter tier or higher

**Annual Commitment Discount** - Save up to 33%
- Starter: Save $31/year (26% off)
- Pro: Save $100/year (33% off)
- Career: Save $200/year (33% off)

**Seasonal Promotions:**
- **New Year Career Boost** (January): 40% off first 3 months
- **Spring Hiring Season** (March-May): Free trial extended to 14 days
- **Black Friday** (November): 50% off annual plans
- **Back to School** (August): Student discount + free resume template bundle

---

### 17.5 Free Trial Strategy

**7-Day Free Trial (No Credit Card Required)**
- Available for Starter, Pro, or Career tier
- Full access to all tier features
- No automatic charge (must manually upgrade)
- Email reminders on Day 3, Day 6, and after expiration

**Trial Conversion Tactics:**
- In-app tips showing how to maximize value
- Success stories from other users
- Limited-time upgrade offer (20% off if upgrade during trial)

**Grace Period:**
- If trial expires, keep read-only access to analyses created during trial
- Encourage upgrade to continue

---

### 17.6 Payment & Billing

**Accepted Methods:**
- Credit/debit cards (Visa, Mastercard, Amex, Discover)
- PayPal
- Apple Pay / Google Pay
- ACH bank transfer (annual plans only)
- Crypto (Bitcoin, Ethereum) - for international users

**Billing Cycle:**
- Monthly: Billed on sign-up date each month
- Annual: Single upfront payment, auto-renews yearly
- Grace period: 7 days after failed payment before downgrade

**Refund Policy:**
- 30-day money-back guarantee (no questions asked)
- Pro-rated refunds for annual plans (if downgrade mid-year)
- No refunds on add-ons after use

**Tax:**
- Prices exclusive of tax (added at checkout based on location)
- VAT for EU customers
- GST for Australian/Indian customers

---

### 17.7 Account Management

**Upgrades:**
- Instant access to new tier features
- Pro-rated credit for unused time on lower tier
- One-click upgrade from dashboard

**Downgrades:**
- Takes effect at next billing cycle (keep current tier until then)
- Data preserved (but access limited to new tier limits)
- Can re-upgrade anytime

**Cancellations:**
- Cancel anytime (no lock-in)
- Access remains until end of billing period
- Data preserved for 90 days (read-only)
- Reactivation offer sent at 30, 60, 90 days

**Pausing Subscription (Pro/Career only):**
- Pause for 1-3 months (e.g., between jobs)
- Data preserved
- $4.99/month pause fee (to cover storage)
- Resume anytime

---

### 17.8 Feature Comparison Table

| Feature | Free | Starter | Pro | Career |
|---------|------|---------|-----|--------|
| **Analyses per month** | 3 | 50 | ∞ | ∞ |
| **Cover letters** | ❌ | 10/mo | ∞ | ∞ |
| **Save analyses** | ❌ | 20 | ∞ | ∞ |
| **Export (PDF/MD)** | ❌ | ✅ | ✅ | ✅ |
| **Batch compare** | ❌ | 3 jobs | 10 jobs | ∞ jobs |
| **Gap analysis** | Basic | Enhanced | Enhanced | Enhanced |
| **Resume optimizer** | ❌ | ❌ | ✅ | ✅ |
| **Interview prep** | ❌ | ❌ | ✅ | ✅ |
| **Salary insights** | ❌ | ❌ | ✅ | ✅ |
| **Application tracker** | ❌ | ❌ | ✅ | ✅ |
| **Analytics dashboard** | ❌ | ❌ | ✅ | ✅ |
| **Resume profiles** | 1 | 1 | 1 | 5 |
| **Storage** | 0 | 100 MB | 1 GB | 10 GB |
| **Browser extension** | ❌ | ✅ | ✅ | ✅ |
| **Email support** | ❌ | 48hr | 24hr | Priority |
| **Expert resume review** | ❌ | ❌ | ❌ | 1/mo |
| **API access** | ❌ | ❌ | ❌ | ✅ |
| **Coaching session** | ❌ | ❌ | ❌ | 30min/mo |

---

### 17.9 Revenue Projections

**Assumptions (Year 1):**
- 50,000 total users
- 3% free → paid conversion
- Tier distribution: 40% Starter, 50% Pro, 10% Career
- 60% monthly, 40% annual

**Monthly Recurring Revenue (MRR) Calculation:**
```
Free users: 48,500 (paying $0)
Paid users: 1,500
  - Starter (40%): 600 × $9.99 = $5,994
  - Pro (50%): 750 × $24.99 = $18,743
  - Career (10%): 150 × $49.99 = $7,499

Total MRR: $32,236
Annual Run Rate (ARR): $386,832
```

**Year 1 Projections:**
| Month | Total Users | Paid Users | MRR | ARR |
|-------|-------------|------------|-----|-----|
| M1 | 1,000 | 30 | $647 | $7,764 |
| M3 | 5,000 | 150 | $3,235 | $38,820 |
| M6 | 15,000 | 450 | $9,706 | $116,472 |
| M12 | 50,000 | 1,500 | $32,236 | $386,832 |

**Churn Assumptions:**
- Starter: 15% monthly churn (job search ends)
- Pro: 10% monthly churn
- Career: 5% monthly churn (sticky for consultants)

---

### 17.10 Implementation Requirements

**Payment Gateway:**
- Stripe (recommended) - handles cards, Apple Pay, Google Pay
- Paddle (alternative) - handles tax, EU VAT automatically
- Chargebee (subscription management) - advanced billing logic

**Features to Build:**

**Billing Dashboard:**
- Current plan and usage
- Upgrade/downgrade buttons
- Payment method management
- Invoice history
- Cancel/pause subscription

**Usage Tracking:**
- Analyses used this month
- Cover letters generated
- Storage used
- API calls (if applicable)
- Progress bars showing limits

**Entitlement System:**
```python
def can_analyze(user):
    if user.tier == 'free':
        return user.analyses_this_month < 3
    elif user.tier == 'starter':
        return user.analyses_this_month < 50
    else:  # pro, career
        return True

def can_generate_cover_letter(user):
    if user.tier == 'free':
        return False
    elif user.tier == 'starter':
        return user.cover_letters_this_month < 10
    else:
        return True
```

**Subscription Events:**
- `subscription.created` → Send welcome email, enable features
- `subscription.renewed` → Reset monthly limits
- `subscription.canceled` → Downgrade at period end, send win-back email
- `payment.failed` → Retry 3 times, then downgrade

**Dunning (Failed Payment Recovery):**
- Day 1: Retry charge, email reminder
- Day 3: Retry charge, urgent email
- Day 5: Retry charge, final warning
- Day 7: Downgrade to free, send win-back offer

---

### 17.11 Marketing & Growth Strategy

**Acquisition Channels:**
- **SEO**: Target keywords like "job application analyzer", "resume scorer", "career fit assessment"
- **Content Marketing**: Blog posts on "How to know if you're qualified", "Job search mistakes"
- **Reddit**: r/jobs, r/resumes, r/careerguidance (authentic engagement, not spam)
- **LinkedIn**: Thought leadership posts, success stories
- **Product Hunt**: Launch with special offer
- **Partnerships**: Career coaches, bootcamps, universities

**Conversion Optimization:**
- A/B test pricing ($9.99 vs $12.99 for Starter)
- Test trial duration (7 days vs 14 days)
- Test trial card requirement (card vs no card)
- Optimize upgrade prompts (timing, copy, design)

**Retention Tactics:**
- Weekly value emails (tips, success stories)
- In-app achievement system (gamification)
- Community forum (connect job seekers)
- Success metrics (show "You saved X hours this month")

**Referral Incentives:**
- "Refer 3 friends, get 3 months free"
- Leaderboard for top referrers
- Swag for power users (t-shirts, stickers)

---

### 17.12 Competitive Pricing Analysis

**Competitor Comparison:**
| Service | Price | What They Offer |
|---------|-------|-----------------|
| **Jobscan** | $49.95/mo | Resume ATS optimization only |
| **VMock** | $20/mo | Resume review, no JD comparison |
| **Resume Worded** | $19/mo | Resume improvement, basic scoring |
| **Our Service** | $24.99/mo | Full analysis, cover letters, tracking |

**Our Advantage:**
- More comprehensive (resume + JD + cover letter)
- Better value (more features at competitive price)
- Unique 10-iteration scoring (no competitor does this)
- Focus on qualification fit, not just resume formatting

---

### 17.13 Subscription Success Metrics

**Key Metrics to Track:**
- **MRR**: Monthly Recurring Revenue
- **ARR**: Annual Run Rate
- **CAC**: Customer Acquisition Cost (target: <$30)
- **LTV**: Lifetime Value (target: >$100)
- **LTV:CAC Ratio**: Target 3:1 or better
- **Churn Rate**: Target <10% monthly for Pro tier
- **Conversion Rate**: Free to Paid (target: 3-5%)
- **Upgrade Rate**: Starter → Pro (target: 20%)
- **ARPU**: Average Revenue Per User (target: $18)
- **NPS**: Net Promoter Score (target: >50)

**Dashboard for Monitoring:**
```
┌─────────────────────────────────────┐
│  Subscription Health Dashboard      │
├─────────────────────────────────────┤
│  MRR: $32,236 (+12% MoM) ✅         │
│  Active Subs: 1,500 (+150 net)      │
│  Churn: 8.5% (down from 10%) ✅     │
│  Trial → Paid: 4.2% ✅              │
│  LTV:CAC: 3.8:1 ✅                  │
│  ARPU: $21.49                        │
└─────────────────────────────────────┘
```

---

### 17.14 Legal & Compliance

**Terms of Service Updates:**
- Clear subscription terms (auto-renewal, cancellation)
- Refund policy disclosure
- Fair usage policy (prevent abuse)
- Data retention on cancellation

**Privacy for Paid Users:**
- Enhanced data security (encryption at rest)
- SOC 2 compliance (for Career tier)
- GDPR/CCPA full compliance
- Right to data export/deletion

**Subscription Laws:**
- FTC compliance (clear pricing, easy cancellation)
- EU consumer protection (14-day cooling off period)
- Automatic renewal disclosure
- Price change notification (30 days advance)

---

This comprehensive subscription model balances accessibility (free tier), value for active users (Starter/Pro), and premium features for power users (Career). The pricing is competitive, the value proposition is clear, and the implementation is detailed for your development team.

---

## 18. Roadmap (Future Versions)

### v1.0 (Launch - MVP)
- ✅ Core analysis (10 iterations)
- ✅ Gap analysis
- ✅ Cover letter generation
- ✅ PDF export
- ✅ User preferences

### v1.1 (Q2 2026)
- Multi-language support (Spanish, French)
- Improved skill synonym database
- Browser extension (analyze from LinkedIn)
- Learning resource recommendations

### v1.2 (Q3 2026)
- User accounts and dashboards
- Save & compare multiple analyses
- Skill growth tracking over time
- Email alerts for saved job matches

### v2.0 (Q4 2026)
- Batch processing (1 resume vs multiple jobs)
- Hiring manager mode (invert analysis)
- ATS integration (Greenhouse, Lever)
- Mobile app (iOS, Android)

### v3.0 (2027)
- Interview prep recommendations
- Salary negotiation insights
- Career path suggestions
- AI mock interviews

---

## 19. Success Metrics (KPIs)

**User Engagement:**
- Daily Active Users (DAU)
- Analyses per user
- Cover letter generation rate
- Return rate (users who come back)

**Quality:**
- User satisfaction (post-analysis survey)
- Score accuracy (user feedback: "Was this accurate?")
- Cover letter usage (did they actually use it?)

**Growth:**
- Sign-up rate
- Conversion (free → pro)
- Referral rate
- App Store ratings (if mobile)

**Performance:**
- Analysis completion rate
- Error rate
- Average latency
- LLM cost per analysis

**Target (6 months post-launch):**
- 10,000 registered users
- 50,000 analyses/month
- 4.5+ star rating
- <$0.50 LLM cost per analysis
- 15% free-to-pro conversion

---

## Appendix A: Skill Taxonomy (Partial)

```json
{
  "programming_languages": {
    "JavaScript": {
      "synonyms": ["JS", "ECMAScript"],
      "related": ["TypeScript", "Node.js"],
      "family": ["Frontend", "Backend"]
    },
    "Python": {
      "synonyms": ["Python3", "Py"],
      "related": ["R", "Julia"],
      "family": ["Data Science", "Backend", "ML"]
    }
  },
  "frameworks": {
    "React": {
      "synonyms": ["React.js", "ReactJS"],
      "related": ["Vue", "Angular", "Svelte"],
      "family": ["Frontend", "SPA"]
    },
    "Django": {
      "synonyms": ["Django REST"],
      "related": ["Flask", "FastAPI"],
      "family": ["Backend", "Python"]
    }
  }
}
```

---

## Appendix B: Example Prompt for LLM Integration

### Job Description Extraction Prompt

```
You are an expert job description parser. Extract structured information from the provided JD text.

Input:
<job_description>
{{JD_TEXT}}
</job_description>

Output JSON schema:
{
  "title": "string",
  "company": "string",
  "location": {
    "city": "string",
    "state": "string",
    "country": "string",
    "remote": "onsite|hybrid|remote",
    "days_onsite": number
  },
  "requirements": {
    "must_have_skills": ["string"],
    "nice_to_have_skills": ["string"],
    "years_required": {"min": number, "max": number},
    "education": "string",
    "certifications": ["string"]
  },
  "responsibilities": ["string"],
  "tech_stack": {
    "primary": ["string"],
    "secondary": ["string"]
  },
  "role_type": "frontend|backend|fullstack|data|ml|devops|qa|pm|design|other",
  "seniority": "intern|junior|mid|senior|staff|principal|architect",
  "management_required": boolean
}

Rules:
- Be conservative: if info not stated, use null/empty array
- Infer seniority from title (e.g., "Senior" → "senior")
- Extract years as numbers (e.g., "5+ years" → {"min": 5})
- Categorize skills into must_have vs nice_to_have based on language ("required", "must", "essential" vs "preferred", "nice to have", "bonus")

Return valid JSON only, no explanation.
```

---

## Appendix C: Acceptance Criteria Checklist

Use this checklist during QA before launch:

- [ ] User can upload PDF/DOCX resume
- [ ] User can paste or upload job description
- [ ] Documents are parsed correctly (text extracted)
- [ ] Analysis completes in <10 seconds for typical docs
- [ ] 10 iteration scores are displayed
- [ ] Final average score is accurate (arithmetic mean)
- [ ] Re-evaluation triggers for scores ≥8.0
- [ ] Gap analysis shows missing required skills
- [ ] Gap analysis shows experience gaps
- [ ] Keyword match visualization is accurate
- [ ] User preferences can be set (optional)
- [ ] Warnings display based on preferences
- [ ] Score <6.0 shows "weak fit" message
- [ ] Score 8.0+ enables "Generate Cover Letter" button
- [ ] Cover letter generation completes in <15 seconds
- [ ] Generated letter includes only verified skills (no fabrication)
- [ ] Generated letter uses current date
- [ ] PDF export works and is readable
- [ ] Markdown export works
- [ ] User can delete their session/documents
- [ ] Site is keyboard-navigable
- [ ] Site works on mobile (responsive)
- [ ] Site loads in <3 seconds (Lighthouse score >80)
- [ ] Error messages are user-friendly
- [ ] LLM failure falls back gracefully
- [ ] Malicious file uploads are rejected
- [ ] Rate limiting prevents abuse
- [ ] Privacy policy is clear and accessible

---

**This completes the Program Requirements Prompt v2.0.**  
Use this document as the system prompt for AI code generation or as a comprehensive spec for development teams.
