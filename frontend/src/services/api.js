// ─── SparkX API Service ───────────────────────────────────────────────────────
// Connects the React frontend to the Python FastAPI backend.
// ALL data comes from the backend — zero hardcoded data in this file.

const API_BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL) || 'http://localhost:8000/api';

// ─── Normalizers: snake_case (backend) → camelCase (frontend) ─────────────────
export function normalizeJob(j) {
  if (!j) return j;
  return {
    ...j,
    companyName:       j.company_name       ?? j.companyName       ?? 'Spark Business Solutions',
    requiredSkills:    j.required_skills    ?? j.requiredSkills    ?? [],
    minExperienceYears:j.min_experience_years != null ? j.min_experience_years : (j.minExperienceYears ?? 2),
    optionalCriteria:  j.optional_criteria  ?? j.optionalCriteria  ?? '',
    codingAssessment:  j.coding_assessment  ?? j.codingAssessment  ?? null,
    codingDifficulty:  j.coding_difficulty  ?? j.codingDifficulty  ?? 'Mid-Level',
    assessmentPool:    j.assessment_pool    ?? j.assessmentPool    ?? {},
    applicantsCount:   j.applicants_count   != null ? j.applicants_count : (j.applicantsCount ?? 0),
    questions:         j.questions          ?? [],
    status:            j.status             ?? 'Active',
    // Compensation Specification
    ctcType:           j.ctc_type           ?? j.ctcType           ?? 'range',
    ctcMin:            j.ctc_min != null ? Number(j.ctc_min) : (j.ctcMin != null ? Number(j.ctcMin) : null),
    ctcMax:            j.ctc_max != null ? Number(j.ctc_max) : (j.ctcMax != null ? Number(j.ctcMax) : null),
    ctcCurrency:       j.ctc_currency       ?? j.ctcCurrency       ?? 'INR',
    ctcPeriod:         j.ctc_period         ?? j.ctcPeriod         ?? 'annual',
    variablePayMin:    j.variable_pay_min != null ? Number(j.variable_pay_min) : (j.variablePayMin != null ? Number(j.variablePayMin) : null),
    variablePayMax:    j.variable_pay_max != null ? Number(j.variable_pay_max) : (j.variablePayMax != null ? Number(j.variablePayMax) : null),
    formattedCompensation: j.formatted_compensation ?? j.formattedCompensation ?? null,
    relationalSkills:      j.relational_skills      ?? j.relationalSkills      ?? null,
  };
}

export function normalizeCandidate(c) {
  if (!c) return c;
  return {
    ...c,
    jobId:           c.job_id          ?? c.jobId,
    companyName:     c.company_name    ?? c.companyName    ?? 'Spark Business Solutions',
    matchScore:      c.match_score     != null ? c.match_score     : (c.matchScore     ?? 0),
    experienceYears: c.experience_years != null ? c.experience_years : (c.experienceYears ?? 0),
    appliedDate:     c.applied_date    ?? c.appliedDate    ?? '',
    fraudFlags:      c.fraud_flags     ?? c.fraudFlags     ?? [],
    integrityScore:  c.integrity_score != null ? c.integrity_score  : (c.integrityScore  ?? 100),
    integrityRisk:   c.integrity_risk  ?? c.integrityRisk  ?? 'Low',
    integrityEvents: c.integrity_events ?? c.integrityEvents ?? [],
    finalDecision:   c.final_decision  ?? c.finalDecision  ?? 'Pending Interview',
    hrNotes:         c.hr_notes        ?? c.hrNotes        ?? '',
    interviewSummary:c.interview_summary ?? c.interviewSummary ?? '',
    evidenceSnippets:c.evidence_snippets ?? c.evidenceSnippets ?? [],
    skillGaps:       c.skill_gaps      ?? c.skillGaps      ?? null,
    resumeSummary:   c.resume_summary  ?? c.resumeSummary  ?? '',
    resumeFilename:  c.resume_filename ?? c.resumeFilename ?? null,
    resumeText:      c.resume_text     ?? c.resumeText     ?? null,
    assessmentData:  c.assessment_data ?? c.assessmentData ?? {},
    codingLanguage:  c.coding_language ?? c.codingLanguage ?? null,
    codingScore:     c.coding_score    != null ? c.coding_score : (c.codingScore ?? 0),
    codingSubmission:c.coding_submission ?? c.codingSubmission ?? null,
    codingResults:   c.coding_results  ?? c.codingResults  ?? {},
    scores:          c.scores          ?? { jobSkills: 0, technicalScore: 0, communication: 0, problemSolving: 0, overall: 0 },
    skills:          c.skills          ?? [],
    relationalSkills:c.relational_skills ?? c.relationalSkills ?? null,
    // Authoritative Candidate Application Compensation Expectations
    currentCtc:                  c.current_ctc != null ? Number(c.current_ctc) : (c.currentCtc != null ? Number(c.currentCtc) : null),
    expectedCtcType:             c.expected_ctc_type ?? c.expectedCtcType ?? 'range',
    expectedCtcMin:              c.expected_ctc_min != null ? Number(c.expected_ctc_min) : (c.expectedCtcMin != null ? Number(c.expectedCtcMin) : null),
    expectedCtcMax:              c.expected_ctc_max != null ? Number(c.expected_ctc_max) : (c.expectedCtcMax != null ? Number(c.expectedCtcMax) : null),
    ctcCurrency:                 c.ctc_currency ?? c.ctcCurrency ?? 'INR',
    compensationAnalysis:        c.compensation_analysis ?? c.compensationAnalysis ?? null,
    jobBudgetFormatted:          c.job_budget_formatted ?? c.jobBudgetFormatted ?? null,
    candidateExpectationFormatted: c.candidate_expectation_formatted ?? c.candidateExpectationFormatted ?? null,
    // 4-Dimensional Authoritative State
    stage:                c.stage                  ?? 'screening',
    assessmentStatus:     c.assessment_status      ?? c.assessmentStatus     ?? 'not_invited',
    interviewStatus:      c.interview_status       ?? c.interviewStatus      ?? 'not_scheduled',
    hiringDecision:       c.hiring_decision        ?? c.hiringDecision       ?? 'undecided',
    assessmentInvitedAt:  c.assessment_invited_at  ?? c.assessmentInvitedAt  ?? null,
    assessmentStartedAt:  c.assessment_started_at  ?? c.assessmentStartedAt  ?? null,
    assessmentSubmittedAt:c.assessment_submitted_at?? c.assessmentSubmittedAt?? null,
    assessmentEvaluatedAt:c.assessment_evaluated_at?? c.assessmentEvaluatedAt?? null,
    interviewStartedAt:   c.interview_started_at   ?? c.interviewStartedAt   ?? null,
    interviewCompletedAt: c.interview_completed_at ?? c.interviewCompletedAt ?? null,
    stageUpdatedAt:       c.stage_updated_at       ?? c.stageUpdatedAt       ?? null,
    decisionUpdatedAt:    c.decision_updated_at    ?? c.decisionUpdatedAt    ?? null,
    interviewScheduledAt: c.interview_scheduled_at ?? c.interviewScheduledAt ?? null,
    interviewMeetingUrl:  c.interview_meeting_url  ?? c.interviewMeetingUrl  ?? null,
    recruiterScore:       c.recruiter_score        != null ? c.recruiter_score : (c.recruiterScore ?? null),
    rejectionReason:      c.rejection_reason       ?? c.rejectionReason      ?? null,
    rejectionCategory:    c.rejection_category     ?? c.rejectionCategory    ?? null,
    matchDetails:         c.match_details          ?? c.matchDetails         ?? null,
    emailLogs:            c.email_logs             ?? c.emailLogs            ?? [],
    reopenedAt:           c.reopened_at            ?? c.reopenedAt           ?? null,
    reopenedBy:           c.reopened_by            ?? c.reopenedBy           ?? null,
    reopenReason:         c.reopen_reason          ?? c.reopenReason         ?? null,
    previousFinalDecision: c.previous_final_decision ?? c.previousFinalDecision ?? null,
  };
}

export const authEventBus = {
  listeners: [],
  on(fn) {
    this.listeners.push(fn);
    return () => { this.listeners = this.listeners.filter(l => l !== fn); };
  },
  emit(event, data) {
    this.listeners.forEach(fn => {
      try { fn(event, data); } catch (e) { console.error('authEventBus error:', e); }
    });
  }
};

export function getAuthHeaders(extra = {}) {
  const token = localStorage.getItem('sparkx_token');
  const headers = { ...extra };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export async function authFetch(url, options = {}) {
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;
  const defaultHeaders = isFormData ? {} : { 'Content-Type': 'application/json' };
  const headers = getAuthHeaders({ ...defaultHeaders, ...(options.headers || {}) });
  const res = await fetch(url, { ...options, headers });
  if (res.status === 401) {
    localStorage.removeItem('sparkx_token');
    authEventBus.emit('UNAUTHORIZED', { url, status: 401 });
  } else if (res.status === 403) {
    authEventBus.emit('FORBIDDEN', { url, status: 403 });
  }
  return res;
}

export const api = {
  // ─── Authentication & Session Validation ────────────────────────────────────
  async getCurrentUser() {
    const token = localStorage.getItem('sparkx_token');
    if (!token) return null;
    try {
      const res = await authFetch(`${API_BASE_URL}/auth/me`, {
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      console.warn('[API] getCurrentUser error:', err.message);
      return null;
    }
  },

  async login(email, password) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
        signal: AbortSignal.timeout(10000),
      });
      const data = await res.json();
      if (!res.ok) return { user: null, error: data.detail || 'Login failed' };
      if (data.token) {
        localStorage.setItem('sparkx_token', data.token);
      }
      return { user: data, error: null };
    } catch (err) {
      if (err.name === 'TimeoutError' || err.name === 'AbortError') {
        return { user: null, error: 'Server connection timed out. Please check if FastAPI is running.' };
      }
      return { user: null, error: 'Cannot reach backend server. Please verify FastAPI is running.' };
    }
  },

  async register(name, email, password, role = 'candidate', adminCode = null, profileData = {}) {
    try {
      const payload = {
        name,
        email,
        password,
        role,
        admin_code: adminCode,
        phone: profileData.phone || null,
        job_role: profileData.jobRole || null,
        experience_years: Number(profileData.experienceYears || 0),
        skills: profileData.skills || [],
        education: profileData.education || null,
        resume_filename: profileData.resumeFilename || null,
        resume_summary: profileData.resumeSummary || null,
        resume_text: profileData.resumeText || null,
      };
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });
      const data = await res.json();
      if (!res.ok) return { user: null, error: data.detail || 'Registration failed' };
      if (data.token) {
        localStorage.setItem('sparkx_token', data.token);
      }
      return { user: data, error: null };
    } catch (err) {
      if (err.name === 'TimeoutError' || err.name === 'AbortError') {
        return { user: null, error: 'Server connection timed out. Please check if FastAPI is running.' };
      }
      return { user: null, error: 'Cannot reach backend server. Please verify FastAPI is running.' };
    }
  },

  async updateProfile(userId, profileData) {
    try {
      const res = await authFetch(`${API_BASE_URL}/auth/profile/${userId}`, {
        method: 'PUT',
        body: JSON.stringify({
          name: profileData.name,
          phone: profileData.phone,
          job_role: profileData.jobRole,
          experience_years: profileData.experienceYears != null ? Number(profileData.experienceYears) : undefined,
          skills: profileData.skills,
          education: profileData.education,
          resume_filename: profileData.resumeFilename,
          resume_summary: profileData.resumeSummary,
          resume_text: profileData.resumeText,
        }),
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) throw new Error('Profile update failed');
      return await res.json();
    } catch (err) {
      console.warn('[API] updateProfile failed:', err.message);
      return null;
    }
  },

  async forgotPassword(email) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
        signal: AbortSignal.timeout(12000),
      });
      const data = await res.json();
      if (!res.ok) return { success: false, error: data.detail || 'Password reset request failed' };
      return { success: true, data, error: null };
    } catch (err) {
      if (err.name === 'TimeoutError' || err.name === 'AbortError') {
        return { success: false, error: 'Connection timed out. Please verify backend service.' };
      }
      return { success: false, error: err.message || 'Cannot connect to authentication service.' };
    }
  },

  async resetPassword(email, resetCode, newPassword) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, reset_code: resetCode, new_password: newPassword }),
        signal: AbortSignal.timeout(12000),
      });
      const data = await res.json();
      if (!res.ok) return { success: false, error: data.detail || 'Password reset failed' };
      return { success: true, data, error: null };
    } catch (err) {
      if (err.name === 'TimeoutError' || err.name === 'AbortError') {
        return { success: false, error: 'Connection timed out. Please try again.' };
      }
      return { success: false, error: err.message || 'Cannot connect to authentication service.' };
    }
  },

  // ─── Organizations / Tenancy ─────────────────────────────────────────────
  async getCurrentOrganization() {
    try {
      const res = await authFetch(`${API_BASE_URL}/organizations/current`, {
        signal: AbortSignal.timeout(8000)
      });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  },

  async updateOrganization(payload) {
    const res = await authFetch(`${API_BASE_URL}/organizations/current`, {
      method: 'PUT',
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Failed to update organization');
    }
    return await res.json();
  },

  // ─── Health ──────────────────────────────────────────────────────────────
  async checkHealth() {
    try {
      const res = await fetch(`${API_BASE_URL}/health`, { signal: AbortSignal.timeout(2500) });
      return res.ok ? await res.json() : null;
    } catch { return null; }
  },

  // ─── Jobs ─────────────────────────────────────────────────────────────────
  async getJobs(statusFilter = null) {
    try {
      const url = statusFilter ? `${API_BASE_URL}/jobs?status=${encodeURIComponent(statusFilter)}` : `${API_BASE_URL}/jobs`;
      const res = await authFetch(url, { signal: AbortSignal.timeout(4000) });
      if (!res.ok) throw new Error('Failed to fetch jobs');
      const data = await res.json();
      return Array.isArray(data) ? data.map(normalizeJob) : [];
    } catch (err) {
      console.warn('[API] getJobs failed:', err.message);
      return null;
    }
  },

  async updateJobStatus(jobId, status, closureReason = null) {
    try {
      const payload = { status, closure_reason: closureReason };
      const res = await authFetch(`${API_BASE_URL}/jobs/${jobId}/status`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) throw new Error('Failed to update job status');
      return normalizeJob(await res.json());
    } catch (err) {
      console.warn('[API] updateJobStatus failed:', err.message);
      return null;
    }
  },

  async createJob(jobData) {
    try {
      const payload = {
        title:                jobData.title,
        department:           jobData.department,
        location:             jobData.location || 'Remote',
        min_experience_years: Number(jobData.minExperienceYears ?? 2),
        education:            jobData.education,
        languages:            Array.isArray(jobData.languages) ? jobData.languages : ['English'],
        required_skills:      jobData.requiredSkills || [],
        optional_criteria:    jobData.optionalCriteria || '',
        description:          jobData.description,
        questions:            jobData.questions || [],
        coding_assessment:    jobData.codingAssessment || jobData.coding_assessment || null,
        coding_difficulty:    jobData.codingDifficulty || jobData.coding_difficulty || null,
        ctc_type:             jobData.ctcType || jobData.ctc_type || null,
        ctc_min:              jobData.ctcMin != null && jobData.ctcMin !== '' ? Number(jobData.ctcMin) : (jobData.ctc_min != null && jobData.ctc_min !== '' ? Number(jobData.ctc_min) : null),
        ctc_max:              jobData.ctcMax != null && jobData.ctcMax !== '' ? Number(jobData.ctcMax) : (jobData.ctc_max != null && jobData.ctc_max !== '' ? Number(jobData.ctc_max) : null),
        ctc_currency:         jobData.ctcCurrency || jobData.ctc_currency || 'INR',
        ctc_period:           jobData.ctcPeriod || jobData.ctc_period || 'per_annum',
        variable_pay_min:     jobData.variablePayMin != null && jobData.variablePayMin !== '' ? Number(jobData.variablePayMin) : (jobData.variable_pay_min != null && jobData.variable_pay_min !== '' ? Number(jobData.variable_pay_min) : null),
        variable_pay_max:     jobData.variablePayMax != null && jobData.variablePayMax !== '' ? Number(jobData.variablePayMax) : (jobData.variable_pay_max != null && jobData.variable_pay_max !== '' ? Number(jobData.variable_pay_max) : null),
        status:               jobData.status || 'Active',
      };
      const res = await authFetch(`${API_BASE_URL}/jobs`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) throw new Error('Failed to create job');
      return normalizeJob(await res.json());
    } catch (err) {
      console.warn('[API] createJob failed:', err.message);
      return null;
    }
  },

  async updateJob(jobId, jobData) {
    try {
      const payload = {
        title:                jobData.title,
        department:           jobData.department,
        location:             jobData.location,
        min_experience_years: jobData.minExperienceYears != null ? Number(jobData.minExperienceYears) : (jobData.min_experience_years != null ? Number(jobData.min_experience_years) : undefined),
        education:            jobData.education,
        languages:            Array.isArray(jobData.languages) ? jobData.languages : undefined,
        required_skills:      jobData.requiredSkills || jobData.required_skills,
        optional_criteria:    jobData.optionalCriteria || jobData.optional_criteria,
        description:          jobData.description,
        questions:            jobData.questions,
        coding_assessment:    jobData.codingAssessment || jobData.coding_assessment,
        coding_difficulty:    jobData.codingDifficulty || jobData.coding_difficulty,
        assessment_pool:      jobData.assessmentPool || jobData.assessment_pool,
        status:               jobData.status,
        ctc_type:             jobData.ctcType !== undefined ? jobData.ctcType : jobData.ctc_type,
        ctc_min:              jobData.ctcMin !== undefined ? (jobData.ctcMin !== null && jobData.ctcMin !== '' ? Number(jobData.ctcMin) : null) : (jobData.ctc_min !== undefined ? (jobData.ctc_min !== null && jobData.ctc_min !== '' ? Number(jobData.ctc_min) : null) : undefined),
        ctc_max:              jobData.ctcMax !== undefined ? (jobData.ctcMax !== null && jobData.ctcMax !== '' ? Number(jobData.ctcMax) : null) : (jobData.ctc_max !== undefined ? (jobData.ctc_max !== null && jobData.ctc_max !== '' ? Number(jobData.ctc_max) : null) : undefined),
        ctc_currency:         jobData.ctcCurrency || jobData.ctc_currency,
        ctc_period:           jobData.ctcPeriod || jobData.ctc_period,
        variable_pay_min:     jobData.variablePayMin !== undefined ? (jobData.variablePayMin !== null && jobData.variablePayMin !== '' ? Number(jobData.variablePayMin) : null) : (jobData.variable_pay_min !== undefined ? (jobData.variable_pay_min !== null && jobData.variable_pay_min !== '' ? Number(jobData.variable_pay_min) : null) : undefined),
        variable_pay_max:     jobData.variablePayMax !== undefined ? (jobData.variablePayMax !== null && jobData.variablePayMax !== '' ? Number(jobData.variablePayMax) : null) : (jobData.variable_pay_max !== undefined ? (jobData.variable_pay_max !== null && jobData.variable_pay_max !== '' ? Number(jobData.variable_pay_max) : null) : undefined),
      };
      Object.keys(payload).forEach(k => payload[k] === undefined && delete payload[k]);

      const res = await authFetch(`${API_BASE_URL}/jobs/${jobId}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) throw new Error('Failed to update job');
      return normalizeJob(await res.json());
    } catch (err) {
      console.warn('[API] updateJob failed:', err.message);
      return null;
    }
  },

  async matchJob(jobId, candidateData) {
    try {
      const payload = {
        name: candidateData.name || '',
        job_role: candidateData.jobRole || candidateData.job_role || '',
        experience_years: Number(candidateData.experienceYears ?? candidateData.experience_years ?? 0),
        skills: candidateData.skills || [],
        education: candidateData.education || '',
        resume_summary: candidateData.resumeSummary || candidateData.resume_summary || '',
        resume_text: candidateData.resumeText || candidateData.resume_text || '',
      };
      const res = await authFetch(`${API_BASE_URL}/jobs/${jobId}/match`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) throw new Error('Match evaluation failed');
      return await res.json();
    } catch (err) {
      console.warn('[API] matchJob failed:', err.message);
      return null;
    }
  },

  async batchMatchJobs(candidateData) {
    try {
      const payload = {
        candidate: {
          name: candidateData.name || '',
          job_role: candidateData.jobRole || candidateData.job_role || '',
          experience_years: Number(candidateData.experienceYears ?? candidateData.experience_years ?? 0),
          skills: candidateData.skills || [],
          education: candidateData.education || '',
          resume_summary: candidateData.resumeSummary || candidateData.resume_summary || '',
          resume_text: candidateData.resumeText || candidateData.resume_text || '',
        }
      };
      const res = await authFetch(`${API_BASE_URL}/jobs/batch-match`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok) throw new Error('Batch match evaluation failed');
      return await res.json();
    } catch (err) {
      console.warn('[API] batchMatchJobs failed:', err.message);
      return null;
    }
  },

  // ─── AI Resume Studio ──────────────────────────────────────────────────
  async getResumes() {
    try {
      const res = await authFetch(`${API_BASE_URL}/resumes`, { signal: AbortSignal.timeout(6000) });
      if (!res.ok) throw new Error('Failed to fetch resumes');
      return await res.json();
    } catch (err) {
      console.warn('[API] getResumes failed:', err.message);
      return [];
    }
  },

  async getResumeInitFromProfile() {
    try {
      const res = await authFetch(`${API_BASE_URL}/resumes/init-from-profile`, { signal: AbortSignal.timeout(6000) });
      if (!res.ok) throw new Error('Failed to initialize resume from profile');
      return await res.json();
    } catch (err) {
      console.warn('[API] getResumeInitFromProfile failed:', err.message);
      return null;
    }
  },

  async getResume(resumeId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/resumes/${resumeId}`, { signal: AbortSignal.timeout(6000) });
      if (!res.ok) throw new Error('Failed to fetch resume');
      return await res.json();
    } catch (err) {
      console.warn('[API] getResume failed:', err.message);
      return null;
    }
  },

  async createResume(payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/resumes`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail || 'Failed to create resume');
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] createResume failed:', err.message);
      throw err;
    }
  },

  async updateResume(resumeId, payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/resumes/${resumeId}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail || 'Failed to update resume');
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] updateResume failed:', err.message);
      throw err;
    }
  },

  async deleteResume(resumeId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/resumes/${resumeId}`, {
        method: 'DELETE',
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) throw new Error('Failed to delete resume');
      return await res.json();
    } catch (err) {
      console.warn('[API] deleteResume failed:', err.message);
      throw err;
    }
  },

  async getResumeVersions(resumeId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/resumes/${resumeId}/versions`, { signal: AbortSignal.timeout(6000) });
      if (!res.ok) throw new Error('Failed to fetch versions');
      return await res.json();
    } catch (err) {
      console.warn('[API] getResumeVersions failed:', err.message);
      return [];
    }
  },

  async syncResumeToProfile(resumeId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/resumes/${resumeId}/sync-profile`, {
        method: 'POST',
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) throw new Error('Failed to sync to profile');
      return await res.json();
    } catch (err) {
      console.warn('[API] syncResumeToProfile failed:', err.message);
      throw err;
    }
  },

  async assistResumeAI(payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/resumes/ai-assist`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(60000),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail || 'AI assistance failed');
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] assistResumeAI failed:', err.message);
      throw err;
    }
  },

  // ─── Candidates ───────────────────────────────────────────────────────────
  async parseResume(formData) {
    try {
      const res = await authFetch(`${API_BASE_URL}/candidates/parse-resume`, {
        method: 'POST',
        body: formData,
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) throw new Error('Resume parsing failed');
      return await res.json();
    } catch (err) {
      console.warn('[API] parseResume error:', err.message);
      return null;
    }
  },

  async getCandidates(params = {}) {
    try {
      try {
        const stored = JSON.parse(localStorage.getItem('sparkx_user') || '{}');
        if (stored?.role && stored.role !== 'recruiter') {
          return [];
        }
      } catch {}

      const query = new URLSearchParams();
      if (params.jobId || params.job_id) query.append('job_id', params.jobId || params.job_id);
      if (params.stage) query.append('stage', params.stage);
      if (params.assessmentStatus || params.assessment_status) query.append('assessment_status', params.assessmentStatus || params.assessment_status);
      if (params.interviewStatus || params.interview_status) query.append('interview_status', params.interviewStatus || params.interview_status);
      if (params.hiringDecision || params.hiring_decision) query.append('hiring_decision', params.hiringDecision || params.hiring_decision);
      if (params.compensationStatus || params.compensation_status) query.append('compensation_status', params.compensationStatus || params.compensation_status);
      if (params.minExpectedCtc != null && params.minExpectedCtc !== '') query.append('min_expected_ctc', params.minExpectedCtc);
      if (params.maxExpectedCtc != null && params.maxExpectedCtc !== '') query.append('max_expected_ctc', params.maxExpectedCtc);
      if (params.q) query.append('q', params.q);

      const qs = query.toString();
      const url = `${API_BASE_URL}/candidates${qs ? `?${qs}` : ''}`;
      const res = await authFetch(url, { signal: AbortSignal.timeout(6000) });
      if (!res.ok) throw new Error('Failed to fetch candidates');
      const data = await res.json();
      return Array.isArray(data) ? data.map(normalizeCandidate) : [];
    } catch (err) {
      console.warn('[API] getCandidates failed:', err.message);
      return null;
    }
  },

  async applyCandidate(candData) {
    try {
      const payload = {
        job_id:            candData.jobId,
        company_name:      candData.companyName || 'Spark Business Solutions',
        name:              candData.name,
        email:             candData.email,
        phone:             candData.phone || '+91 98000 00000',
        experience_years:  Number(candData.experienceYears ?? 0),
        education:         candData.education,
        skills:            candData.skills || [],
        resume_summary:    candData.resumeSummary || '',
        resume_filename:   candData.resumeFilename || null,
        resume_text:       candData.resumeText || null,
        fraud_flags:       candData.fraudFlags || [],
        current_ctc:       candData.currentCtc != null && candData.currentCtc !== '' ? Number(candData.currentCtc) : (candData.current_ctc != null && candData.current_ctc !== '' ? Number(candData.current_ctc) : null),
        expected_ctc_type: candData.expectedCtcType || candData.expected_ctc_type || null,
        expected_ctc_min:  candData.expectedCtcMin != null && candData.expectedCtcMin !== '' ? Number(candData.expectedCtcMin) : (candData.expected_ctc_min != null && candData.expected_ctc_min !== '' ? Number(candData.expected_ctc_min) : null),
        expected_ctc_max:  candData.expectedCtcMax != null && candData.expectedCtcMax !== '' ? Number(candData.expectedCtcMax) : (candData.expected_ctc_max != null && candData.expected_ctc_max !== '' ? Number(candData.expected_ctc_max) : null),
        ctc_currency:      candData.ctcCurrency || candData.ctc_currency || 'INR',
      };
      const res = await authFetch(`${API_BASE_URL}/candidates/apply`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) throw new Error('Application failed');
      return normalizeCandidate(await res.json());
    } catch (err) {
      console.warn('[API] applyCandidate failed:', err.message);
      return null;
    }
  },

  async getMyApplications(email) {
    try {
      if (!email) return [];
      const res = await authFetch(`${API_BASE_URL}/candidates/my-applications?email=${encodeURIComponent(email)}`, {
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) throw new Error('Failed to fetch my applications');
      const data = await res.json();
      return Array.isArray(data) ? data.map(app => ({
        id: app.id,
        name: app.name,
        email: app.email,
        jobId: app.job_id,
        jobTitle: app.job_title,
        companyName: app.company_name || 'Spark Business Solutions',
        department: app.department,
        location: app.location,
        appliedDate: app.applied_date,
        status: app.status,
        finalDecision: app.final_decision,
        matchScore: app.match_score,
        experienceYears: app.experience_years,
        skills: app.skills || [],
        resumeFilename: app.resume_filename,
        resumeSummary: app.resume_summary,
        scores: app.scores || {},
        skillGaps: app.skill_gaps || {},
        interviewScheduledAt: app.interview_scheduled_at,
        interviewMeetingUrl: app.interview_meeting_url,
        // Candidate's own submitted compensation & job budget preview
        currentCtc: app.current_ctc != null ? Number(app.current_ctc) : null,
        expectedCtcType: app.expected_ctc_type || 'range',
        expectedCtcMin: app.expected_ctc_min != null ? Number(app.expected_ctc_min) : null,
        expectedCtcMax: app.expected_ctc_max != null ? Number(app.expected_ctc_max) : null,
        ctcCurrency: app.ctc_currency || 'INR',
        formattedCandidateCompensation: app.formatted_candidate_compensation || null,
        formattedJobCompensation: app.formatted_job_compensation || null,
        // Authoritative 4-Dimensional State
        stage: app.stage || 'screening',
        assessmentStatus: app.assessment_status || 'not_invited',
        interviewStatus: app.interview_status || 'not_scheduled',
        hiringDecision: app.hiring_decision || 'undecided',
        assessmentInvitedAt: app.assessment_invited_at || null,
        assessmentStartedAt: app.assessment_started_at || null,
        assessmentSubmittedAt: app.assessment_submitted_at || null,
        assessmentEvaluatedAt: app.assessment_evaluated_at || null,
        interviewStartedAt: app.interview_started_at || null,
        interviewCompletedAt: app.interview_completed_at || null,
        stageUpdatedAt: app.stage_updated_at || null,
        decisionUpdatedAt: app.decision_updated_at || null,
        codingScore: app.coding_score != null ? app.coding_score : null,
        recruiterScore: app.recruiter_score != null ? app.recruiter_score : (app.recruiterScore ?? null),
        rejectionReason: app.rejection_reason ?? app.rejectionReason ?? null,
        rejectionCategory: app.rejection_category ?? app.rejectionCategory ?? null,
        matchDetails: app.match_details ?? app.matchDetails ?? null,
      })) : [];
    } catch (err) {
      console.warn('[API] getMyApplications failed:', err.message);
      return [];
    }
  },

  async updateCandidateStatus(candidateId, status, hrNotes = '', recruiterScore = null, rejectionReason = null, rejectionCategory = null) {
    try {
      const payload = { status, hr_notes: hrNotes };
      if (recruiterScore !== null && recruiterScore !== undefined && recruiterScore !== '') {
        payload.recruiter_score = Number(recruiterScore);
      }
      if (rejectionReason !== null && rejectionReason !== undefined) {
        payload.rejection_reason = rejectionReason;
      }
      if (rejectionCategory !== null && rejectionCategory !== undefined) {
        payload.rejection_category = rejectionCategory;
      }
      const res = await authFetch(`${API_BASE_URL}/candidates/${candidateId}/status`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(4000),
      });
      return res.ok ? await res.json() : null;
    } catch { return null; }
  },

  async updateCandidateStage(candidateId, stage, notes = '') {
    try {
      const res = await authFetch(`${API_BASE_URL}/candidates/${candidateId}/stage`, {
        method: 'PATCH',
        body: JSON.stringify({ stage, notes }),
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || 'Failed to update candidate stage');
      }
      return normalizeCandidate(await res.json());
    } catch (err) {
      console.warn('[API] updateCandidateStage failed:', err.message);
      throw err;
    }
  },

  async updateHiringDecision(candidateId, decision, extra = {}) {
    try {
      const payload = {
        decision,
        hr_notes: extra.hrNotes || '',
        recruiter_score: extra.recruiterScore != null ? Number(extra.recruiterScore) : null,
        rejection_reason: extra.rejectionReason || null,
        rejection_category: extra.rejectionCategory || null,
        rationale_category: extra.rationaleCategory || null,
        rationale_note: extra.rationaleNote || null,
        evidence_references: extra.evidenceReferences || [],
        job_id: extra.jobId || null,
      };
      const res = await authFetch(`${API_BASE_URL}/candidates/${candidateId}/decision`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || 'Failed to update hiring decision');
      }
      return normalizeCandidate(await res.json());
    } catch (err) {
      console.warn('[API] updateHiringDecision failed:', err.message);
      throw err;
    }
  },

  async getCandidateDecisionContext(candidateId, jobId = null) {
    try {
      const url = jobId
        ? `${API_BASE_URL}/candidates/${encodeURIComponent(candidateId)}/decision-context?job_id=${encodeURIComponent(jobId)}`
        : `${API_BASE_URL}/candidates/${encodeURIComponent(candidateId)}/decision-context`;
      const res = await authFetch(url, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Failed to fetch decision context (${res.status})`);
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] getCandidateDecisionContext failed:', err.message);
      throw err;
    }
  },

  async getCandidateDecisionHistory(candidateId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/candidates/${encodeURIComponent(candidateId)}/decision-history`, {
        signal: AbortSignal.timeout(6000)
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Failed to fetch decision history (${res.status})`);
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] getCandidateDecisionHistory failed:', err.message);
      throw err;
    }
  },

  async reopenCandidate(candidateId, reason) {
    try {
      const res = await authFetch(`${API_BASE_URL}/candidates/${candidateId}/reopen`, {
        method: 'POST',
        body: JSON.stringify({ reason }),
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || 'Failed to reopen application');
      }
      return normalizeCandidate(await res.json());
    } catch (err) {
      console.warn('[API] reopenCandidate failed:', err.message);
      throw err;
    }
  },

  async inviteAssessment(candidateId, customMessage = '') {
    try {
      const res = await authFetch(`${API_BASE_URL}/candidates/${candidateId}/invite-assessment`, {
        method: 'POST',
        body: JSON.stringify({ custom_message: customMessage }),
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || 'Failed to invite to assessment');
      }
      return normalizeCandidate(await res.json());
    } catch (err) {
      console.warn('[API] inviteAssessment failed:', err.message);
      throw err;
    }
  },

  async getPipelineSummary(jobId = null) {
    try {
      const query = new URLSearchParams();
      if (jobId && jobId !== 'ALL') query.append('job_id', jobId);
      const qs = query.toString();
      const res = await authFetch(`${API_BASE_URL}/candidates/pipeline-summary${qs ? `?${qs}` : ''}`, {
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) throw new Error('Failed to fetch pipeline summary');
      return await res.json();
    } catch (err) {
      console.warn('[API] getPipelineSummary failed:', err.message);
      return null;
    }
  },

  async bulkCandidateAction(payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/candidates/bulk-action`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || 'Bulk action failed');
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] bulkCandidateAction failed:', err.message);
      throw err;
    }
  },

  async getAuditLogs(candidateId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/candidates/${candidateId}/audit-logs`, {
        signal: AbortSignal.timeout(5000)
      });
      return res.ok ? await res.json() : [];
    } catch (err) {
      console.warn('[API] getAuditLogs failed:', err.message);
      return [];
    }
  },

  async getCandidateAuditLogs(candidateId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/candidates/${candidateId}/audit-logs`, {
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) throw new Error('Failed to fetch audit logs');
      return await res.json();
    } catch (err) {
      console.warn('[API] getCandidateAuditLogs failed:', err.message);
      return [];
    }
  },

  async scheduleInterview(candidateId, scheduledAt, notes = '', meetingUrl = '') {
    try {
      const res = await authFetch(`${API_BASE_URL}/candidates/${candidateId}/schedule`, {
        method: 'POST',
        body: JSON.stringify({ 
          scheduled_at: scheduledAt, 
          notes,
          meeting_url: meetingUrl 
        }),
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) throw new Error('Failed to schedule interview');
      return normalizeCandidate(await res.json());
    } catch (err) {
      console.warn('[API] scheduleInterview failed:', err.message);
      return null;
    }
  },

  async getGoogleMeetStatus() {
    try {
      const res = await authFetch(`${API_BASE_URL}/auth/google/status`, {
        signal: AbortSignal.timeout(4000)
      });
      if (!res.ok) return { configured: false, connected: false };
      return await res.json();
    } catch (err) {
      return { configured: false, connected: false };
    }
  },

  getGoogleConnectUrl() {
    return `${API_BASE_URL}/auth/google/connect`;
  },

  async disconnectGoogleMeet() {
    try {
      const res = await authFetch(`${API_BASE_URL}/auth/google/disconnect`, {
        method: 'POST',
        signal: AbortSignal.timeout(5000)
      });
      return res.ok;
    } catch (err) {
      return false;
    }
  },

  async sendEmail(candidateId, templateType, customMessage = '') {
    try {
      const res = await authFetch(`${API_BASE_URL}/candidates/${candidateId}/send-email`, {
        method: 'POST',
        body: JSON.stringify({ template_type: templateType, custom_message: customMessage }),
        signal: AbortSignal.timeout(4000),
      });
      if (!res.ok) throw new Error('Failed to send email');
      return await res.json();
    } catch (err) {
      console.warn('[API] sendEmail failed:', err.message);
      return null;
    }
  },

  async getAIStatus() {
    try {
      const res = await authFetch(`${API_BASE_URL}/interview/ai-status`, {
        signal: AbortSignal.timeout(3000)
      });
      if (!res.ok) throw new Error('AI status fetch failed');
      return await res.json();
    } catch (err) {
      return { active: false, provider: 'Local NLP', has_key: false, mode: 'simulated' };
    }
  },

  async updateAIConfig(provider, apiKey) {
    try {
      const res = await authFetch(`${API_BASE_URL}/interview/ai-config`, {
        method: 'POST',
        body: JSON.stringify({ provider, api_key: apiKey }),
        signal: AbortSignal.timeout(10000)
      });
      if (!res.ok) throw new Error('Failed to update AI config');
      return await res.json();
    } catch (err) {
      return { success: false, message: err.message };
    }
  },

  async generateCandidateQuestions({ jobId, candidateId, candidateName, candidateSkills = [], experienceYears = 2 }) {
    try {
      const res = await authFetch(`${API_BASE_URL}/interview/candidate-questions`, {
        method: 'POST',
        body: JSON.stringify({
          job_id: jobId,
          candidate_id: candidateId,
          candidate_name: candidateName || 'Candidate',
          candidate_skills: candidateSkills,
          experience_years: Number(experienceYears ?? 0),
        }),
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) throw new Error('Dynamic question generation failed');
      const data = await res.json();
      return {
        questions: data?.questions || [],
        candidateName: data?.candidate_name,
        roleTitle: data?.role_title
      };
    } catch (err) {
      console.warn('[API] generateCandidateQuestions fallback:', err.message);
      return null;
    }
  },

  async evaluateAdaptiveAnswer(questionPrompt, candidateAnswer, idealKeywords = [], followUpVague = null, followUpExpert = null) {
    try {
      const res = await authFetch(`${API_BASE_URL}/interview/adaptive-question`, {
        method: 'POST',
        body: JSON.stringify({
          question_prompt: questionPrompt,
          candidate_answer: candidateAnswer,
          ideal_keywords: idealKeywords,
          follow_up_vague: followUpVague,
          follow_up_expert: followUpExpert,
        }),
        signal: AbortSignal.timeout(4000),
      });
      if (!res.ok) throw new Error('Adaptive evaluation failed');
      return await res.json();
    } catch {
      return null;
    }
  },

  // ─── Presets ──────────────────────────────────────────────────────────────
  async getPresets() {
    try {
      const res = await authFetch(`${API_BASE_URL}/presets`, { signal: AbortSignal.timeout(3000) });
      return res.ok ? await res.json() : [];
    } catch { return []; }
  },

  // ─── Telemetry ────────────────────────────────────────────────────────────
  async logTelemetry(candidateId, event) {
    try {
      await authFetch(`${API_BASE_URL}/interview/telemetry`, {
        method: 'POST',
        body: JSON.stringify({ candidate_id: candidateId, timestamp: event.timestamp, event_type: event.type, description: event.description, severity: event.severity || 'medium' }),
        signal: AbortSignal.timeout(2000),
      });
    } catch { /* non-blocking */ }
  },

  // ─── Evaluation ───────────────────────────────────────────────────────────
  async evaluateInterview(payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/interview/evaluate`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(4000),
      });
      return res.ok ? await res.json() : null;
    } catch { return null; }
  },

  // ─── 4-Category Technical Assessment API ─────────────────────────────────
  async getAssessment(candidateId, jobId) {
    try {
      const url = `${API_BASE_URL}/assessment/${candidateId}${jobId ? `?job_id=${jobId}` : ''}`;
      const res = await authFetch(url, {
        signal: AbortSignal.timeout(30000),
      });
      if (!res.ok) throw new Error(`Failed to load assessment: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('getAssessment error:', err);
      return null;
    }
  },

  // ─── Recruiter Assessment Studio: AI Config Generator ─────────────────────
  async generateStudioConfig(jobId, mcqCount = 5, interviewQCount = 3, difficulty = 'Mid-Level', forceRefresh = false) {
    try {
      const params = new URLSearchParams({
        mcq_count: mcqCount,
        interview_q_count: interviewQCount,
        difficulty,
      });
      if (forceRefresh) {
        params.append('force_refresh', 'true');
        params.append('_t', Date.now().toString());
      }
      const res = await authFetch(`${API_BASE_URL}/assessment/studio/job/${jobId}?${params}`, {
        signal: AbortSignal.timeout(60000), // LLM may take a moment
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Studio config generation failed: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.warn('generateStudioConfig error:', err);
      throw err;
    }
  },

  // ─── Supported Languages: Sandbox-detected authoritative list ─────────────
  async getSupportedLanguages() {
    try {
      const res = await (typeof authFetch === 'function' ? authFetch : fetch)(`${API_BASE_URL}/assessment/supported-languages`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`getSupportedLanguages failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('getSupportedLanguages error:', err);
      return [
        { id: 'python', name: 'Python', isExecutable: true, monacoLang: 'python', icon: '🐍' },
        { id: 'sql', name: 'SQL', isExecutable: true, monacoLang: 'sql', icon: '🗄️' },
      ];
    }
  },

  // ─── Recruiter: Expected Update Date ──────────────────────────────────────
  async setExpectedUpdateDate(candidateId, payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/candidates/${candidateId}/expected-update-date`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`setExpectedUpdateDate failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('setExpectedUpdateDate error:', err);
      return null;
    }
  },

  // ─── Recruiter: Send candidate communication update ───────────────────────
  async sendRecruiterUpdate(candidateId, payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/candidates/${candidateId}/send-recruiter-update`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) throw new Error(`sendRecruiterUpdate failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('sendRecruiterUpdate error:', err);
      return null;
    }
  },

  // ─── Recruiter: Update Timeline (due today / tomorrow / overdue) ──────────
  async getUpdateTimeline() {
    try {
      const res = await authFetch(`${API_BASE_URL}/candidates/recruiter/update-timeline`, {
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) throw new Error(`getUpdateTimeline failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('getUpdateTimeline error:', err);
      return null;
    }
  },

  async runCodeSandbox(payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/run-code`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) throw new Error(`Code execution failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('runCodeSandbox error:', err);
      return {
        all_passed: false,
        passed_count: 0,
        total_count: 1,
        test_results: [{ name: 'Execution Timeout / Error', passed: false, error: err.message, duration: '0ms' }],
        console_output: `> Sandbox Error: ${err.message}`,
        execution_ms: 0,
      };
    }
  },

  async submitAssessment(candidateId, payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/${candidateId}/submit`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(30000),
      });
      if (!res.ok) throw new Error(`Submission failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.error('submitAssessment error:', err);
      return null;
    }
  },

  // ─── Coding Problem Bank & Recruiter Authoring ───────────────────────────
  async getSupportedCodingLanguages() {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/problems/languages`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`getSupportedCodingLanguages failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('getSupportedCodingLanguages error:', err);
      return [];
    }
  },

  async getCodingProblems({ difficulty = '', search = '', execution_mode = '', is_system = '' } = {}) {
    try {
      const params = new URLSearchParams();
      if (difficulty) params.append('difficulty', difficulty);
      if (search) params.append('search', search);
      if (execution_mode) params.append('execution_mode', execution_mode);
      if (is_system !== '') params.append('is_system', String(is_system));
      const qs = params.toString() ? `?${params.toString()}` : '';
      const res = await authFetch(`${API_BASE_URL}/assessment/problems${qs}`, {
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) throw new Error(`getCodingProblems failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('getCodingProblems error:', err);
      return [];
    }
  },

  async getCodingProblem(problemId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/problems/${problemId}`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`getCodingProblem failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('getCodingProblem error:', err);
      return null;
    }
  },

  async createCodingProblem(payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/problems`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Failed to create coding problem: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('createCodingProblem error:', err);
      throw err;
    }
  },

  async updateCodingProblem(problemId, payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/problems/${problemId}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Failed to update coding problem: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('updateCodingProblem error:', err);
      throw err;
    }
  },

  async deleteCodingProblem(problemId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/problems/${problemId}`, {
        method: 'DELETE',
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`deleteCodingProblem failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.error('deleteCodingProblem error:', err);
      throw err;
    }
  },

  async getAssessmentCodingProblems(assessmentId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/${assessmentId}/coding-problems`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`getAssessmentCodingProblems failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('getAssessmentCodingProblems error:', err);
      return [];
    }
  },

  async attachAssessmentCodingProblems(assessmentId, problems) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/${assessmentId}/coding-problems`, {
        method: 'POST',
        body: JSON.stringify({ problems }),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Failed to attach coding problems: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('attachAssessmentCodingProblems error:', err);
      throw err;
    }
  },

  // ─── Phase 4B.2: Authoritative MCQ Question Bank & Assessment Integration ─
  async getMCQQuestions({ category = '', difficulty = '', search = '', skill = '', is_system = '', is_active = '' } = {}) {
    try {
      const params = new URLSearchParams();
      if (category) params.append('category', category);
      if (difficulty) params.append('difficulty', difficulty);
      if (search) params.append('search', search);
      if (skill) params.append('skill', skill);
      if (is_system !== '') params.append('is_system', String(is_system));
      if (is_active !== '') params.append('is_active', String(is_active));
      const qs = params.toString() ? `?${params.toString()}` : '';
      const res = await authFetch(`${API_BASE_URL}/assessment/mcq-questions${qs}`, {
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) throw new Error(`getMCQQuestions failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('getMCQQuestions error:', err);
      return [];
    }
  },

  async getMCQQuestion(questionId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/mcq-questions/${questionId}`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`getMCQQuestion failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('getMCQQuestion error:', err);
      return null;
    }
  },

  async createMCQQuestion(payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/mcq-questions`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Failed to create MCQ question: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('createMCQQuestion error:', err);
      throw err;
    }
  },

  async updateMCQQuestion(questionId, payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/mcq-questions/${questionId}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Failed to update MCQ question: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('updateMCQQuestion error:', err);
      throw err;
    }
  },

  async deleteMCQQuestion(questionId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/mcq-questions/${questionId}`, {
        method: 'DELETE',
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`deleteMCQQuestion failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.error('deleteMCQQuestion error:', err);
      throw err;
    }
  },

  async getAssessmentMCQs(assessmentId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/${assessmentId}/mcqs`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`getAssessmentMCQs failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('getAssessmentMCQs error:', err);
      return [];
    }
  },

  async attachAssessmentMCQs(assessmentId, mcqs) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/${assessmentId}/mcqs`, {
        method: 'POST',
        body: JSON.stringify({ mcqs }),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Failed to attach MCQs: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('attachAssessmentMCQs error:', err);
      throw err;
    }
  },

  // ─── Phase 4E.5: Advanced Assessment Builder API ──────────────────────────
  async listBuilderAssessments(jobId = null) {
    try {
      const qs = jobId ? `?job_id=${encodeURIComponent(jobId)}` : '';
      const res = await authFetch(`${API_BASE_URL}/assessment/builder/assessments${qs}`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`listBuilderAssessments failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('listBuilderAssessments error:', err);
      return [];
    }
  },

  async createBuilderAssessment(payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/builder/assessments`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Failed to create assessment: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('createBuilderAssessment error:', err);
      throw err;
    }
  },

  async getBuilderAssessment(assessmentId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/builder/assessments/${encodeURIComponent(assessmentId)}`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`getBuilderAssessment failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('getBuilderAssessment error:', err);
      throw err;
    }
  },

  async updateBuilderAssessment(assessmentId, payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/builder/assessments/${encodeURIComponent(assessmentId)}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Failed to update assessment: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('updateBuilderAssessment error:', err);
      throw err;
    }
  },

  async attachBuilderQuestion(assessmentId, payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/builder/assessments/${encodeURIComponent(assessmentId)}/questions`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Failed to attach question: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('attachBuilderQuestion error:', err);
      throw err;
    }
  },

  async removeBuilderQuestion(assessmentId, questionType, questionId) {
    try {
      const res = await authFetch(
        `${API_BASE_URL}/assessment/builder/assessments/${encodeURIComponent(assessmentId)}/questions/${encodeURIComponent(questionType)}/${encodeURIComponent(questionId)}`,
        {
          method: 'DELETE',
          signal: AbortSignal.timeout(8000),
        }
      );
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Failed to remove question: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('removeBuilderQuestion error:', err);
      throw err;
    }
  },

  async reorderBuilderQuestions(assessmentId, items) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/builder/assessments/${encodeURIComponent(assessmentId)}/questions/reorder`, {
        method: 'PUT',
        body: JSON.stringify({ items }),
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Failed to reorder questions: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('reorderBuilderQuestions error:', err);
      throw err;
    }
  },

  async autoSelectBuilderQuestions(assessmentId, payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/builder/assessments/${encodeURIComponent(assessmentId)}/auto-select`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Auto-select failed: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('autoSelectBuilderQuestions error:', err);
      throw err;
    }
  },

  async validateBuilderAssessment(assessmentId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/builder/assessments/${encodeURIComponent(assessmentId)}/validate`, {
        method: 'POST',
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Validation failed: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('validateBuilderAssessment error:', err);
      throw err;
    }
  },

  async publishBuilderAssessment(assessmentId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/builder/assessments/${encodeURIComponent(assessmentId)}/publish`, {
        method: 'POST',
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Publish failed: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('publishBuilderAssessment error:', err);
      throw err;
    }
  },

  async archiveBuilderAssessment(assessmentId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/builder/assessments/${encodeURIComponent(assessmentId)}/archive`, {
        method: 'POST',
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Archive failed: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('archiveBuilderAssessment error:', err);
      throw err;
    }
  },

  async previewBuilderAssessment(assessmentId, asCandidate = false) {
    try {
      const qs = asCandidate ? '?as_candidate=true' : '';
      const res = await authFetch(`${API_BASE_URL}/assessment/builder/assessments/${encodeURIComponent(assessmentId)}/preview${qs}`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`Preview failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.error('previewBuilderAssessment error:', err);
      throw err;
    }
  },

  async listUnifiedQuestions(params = {}) {
    try {
      const qs = new URLSearchParams();
      if (params.question_type) qs.append('question_type', params.question_type);
      if (params.difficulty) qs.append('difficulty', params.difficulty);
      if (params.category) qs.append('category', params.category);
      if (params.skill) qs.append('skill', params.skill);
      if (params.search) qs.append('search', params.search);
      const queryStr = qs.toString() ? `?${qs.toString()}` : '';
      const res = await authFetch(`${API_BASE_URL}/assessment/questions${queryStr}`, {
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) throw new Error(`listUnifiedQuestions failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('listUnifiedQuestions error:', err);
      return [];
    }
  },

  async createUnifiedQuestion(payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/questions`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `Failed to create question: ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.error('createUnifiedQuestion error:', err);
      throw err;
    }
  },

  // ─── External Coding Assessment Platforms ───────────────────────────────
  async getExternalPlatforms() {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/external/platforms`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`getExternalPlatforms failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('getExternalPlatforms error:', err);
      return [];
    }
  },

  async searchExternalQuestions(platform = 'hackerrank', query = '', difficulty = '', limit = 100) {
    try {
      const params = new URLSearchParams({ platform, query, difficulty, limit: String(limit) });
      const res = await authFetch(`${API_BASE_URL}/assessment/external/questions?${params.toString()}`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`searchExternalQuestions failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('searchExternalQuestions error:', err);
      return [];
    }
  },

  async createExternalAssessment(payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/external/create`, {
        method: 'POST',
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) throw new Error(`createExternalAssessment failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.error('createExternalAssessment error:', err);
      return null;
    }
  },

  async syncExternalAssessment(candidateId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/external/${candidateId}/sync`, {
        method: 'POST',
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) throw new Error(`syncExternalAssessment failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.error('syncExternalAssessment error:', err);
      return null;
    }
  },

  async getExternalAssessmentResult(candidateId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/external/${candidateId}/result`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`getExternalAssessmentResult failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('getExternalAssessmentResult error:', err);
      return null;
    }
  },


  async startAssessment(candidateId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/assessment/${candidateId}/start`, {
        method: 'POST',
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || 'Failed to start assessment');
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] startAssessment error:', err.message);
      return null;
    }
  },

  async startInterview(candidateId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/interview/start`, {
        method: 'POST',
        body: JSON.stringify({ candidate_id: candidateId }),
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || 'Failed to start interview');
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] startInterview error:', err.message);
      return null;
    }
  },

  async queryCopilot({ query, candidateId = null, jobId = null, userRole = 'recruiter', userEmail = null, userName = null }) {
    try {
      const res = await authFetch(`${API_BASE_URL}/copilot/query`, {
        method: 'POST',
        body: JSON.stringify({ 
          query, 
          candidate_id: candidateId, 
          job_id: jobId,
          user_role: userRole,
          user_email: userEmail,
          user_name: userName
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || 'Copilot query failed');
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] queryCopilot error:', err.message);
      return null;
    }
  },

  // ─── PHASE 4G.2: RECRUITER AI DECISION ASSISTANT (CANDIDATE SCOPE) ────────
  async queryDecisionAssistant({ candidateId, query, jobId = null, cohortCandidateIds = null }) {
    try {
      const res = await authFetch(`${API_BASE_URL}/candidates/${candidateId}/decision-assistant`, {
        method: 'POST',
        body: JSON.stringify({
          query,
          job_id: jobId,
          cohort_candidate_ids: cohortCandidateIds
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || 'Decision assistant query failed');
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] queryDecisionAssistant error:', err.message);
      throw err;
    }
  },

  // ─── PHASE 4G.3: RECRUITER AI DECISION ASSISTANT (JOB POOL SCOPE) ───────────
  async queryJobDecisionAssistant({ jobId, query, limit = 10, filterStage = null }) {
    try {
      const res = await authFetch(`${API_BASE_URL}/jobs/${jobId}/decision-assistant`, {
        method: 'POST',
        body: JSON.stringify({
          query,
          limit,
          filter_stage: filterStage
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || 'Job decision assistant query failed');
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] queryJobDecisionAssistant error:', err.message);
      throw err;
    }
  },

  // ─── PHASE 4C: INTERVIEW AVAILABILITY & SCHEDULING ────────────────────────
  async getRecruiterAvailabilities({ jobId = null, date = null } = {}) {
    try {
      const params = new URLSearchParams();
      if (jobId) params.append('job_id', jobId);
      if (date) params.append('date', date);
      const qs = params.toString() ? `?${params.toString()}` : '';
      const res = await authFetch(`${API_BASE_URL}/scheduling/availability${qs}`);
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || 'Failed to fetch availabilities');
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] getRecruiterAvailabilities error:', err.message);
      return [];
    }
  },

  async createRecruiterAvailability(payload) {
    const res = await authFetch(`${API_BASE_URL}/scheduling/availability`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to create availability');
    }
    return await res.json();
  },

  async updateRecruiterAvailability(availabilityId, payload) {
    const res = await authFetch(`${API_BASE_URL}/scheduling/availability/${availabilityId}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to update availability');
    }
    return await res.json();
  },

  async deleteRecruiterAvailability(availabilityId) {
    const res = await authFetch(`${API_BASE_URL}/scheduling/availability/${availabilityId}`, {
      method: 'DELETE'
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to delete availability');
    }
    return await res.json();
  },

  async addAvailabilityBlock(availabilityId, payload) {
    const res = await authFetch(`${API_BASE_URL}/scheduling/availability/${availabilityId}/block`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to add block');
    }
    return await res.json();
  },

  async getInterviewSlots({ jobId = null, candidateId = null, timezone = 'UTC', fromDate = null, toDate = null } = {}) {
    try {
      const params = new URLSearchParams();
      if (jobId) params.append('job_id', jobId);
      if (candidateId) params.append('candidate_id', candidateId);
      if (timezone) params.append('timezone', timezone);
      if (fromDate) params.append('from_date', fromDate);
      if (toDate) params.append('to_date', toDate);
      const qs = params.toString() ? `?${params.toString()}` : '';
      const res = await authFetch(`${API_BASE_URL}/scheduling/slots${qs}`);
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || 'Failed to fetch interview slots');
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] getInterviewSlots error:', err.message);
      return [];
    }
  },

  async bookInterviewSlot(payload) {
    const res = await authFetch(`${API_BASE_URL}/scheduling/book`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      const error = new Error(err.detail || 'Failed to book slot');
      error.status = res.status;
      throw error;
    }
    return await res.json();
  },

  async rescheduleInterview(payload) {
    const res = await authFetch(`${API_BASE_URL}/scheduling/reschedule`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      const error = new Error(err.detail || 'Failed to reschedule interview');
      error.status = res.status;
      throw error;
    }
    return await res.json();
  },

  async cancelInterview(payload) {
    const res = await authFetch(`${API_BASE_URL}/scheduling/cancel`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to cancel interview');
    }
    return await res.json();
  },

  async getMyInterviews() {
    try {
      const res = await authFetch(`${API_BASE_URL}/scheduling/my-interviews`);
      if (!res.ok) return [];
      return await res.json();
    } catch (err) {
      console.warn('[API] getMyInterviews error:', err.message);
      return [];
    }
  },

  // ─── PHASE 4E.1: RELATIONAL SKILL ARCHITECTURE METHODS ───────────────────────
  async getCanonicalSkills(q = '', category = '', limit = 50) {
    try {
      const params = new URLSearchParams();
      if (q) params.append('q', q);
      if (category) params.append('category', category);
      params.append('limit', limit);
      const res = await fetch(`${API_BASE_URL}/skills?${params.toString()}`);
      if (!res.ok) return [];
      return await res.json();
    } catch (err) {
      console.warn('[API] getCanonicalSkills error:', err.message);
      return [];
    }
  },

  async getCandidateSkills(candidateId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/skills/candidates/${candidateId}`);
      if (!res.ok) return [];
      return await res.json();
    } catch (err) {
      console.warn('[API] getCandidateSkills error:', err.message);
      return [];
    }
  },

  async getJobSkillRequirements(jobId) {
    try {
      const res = await fetch(`${API_BASE_URL}/skills/jobs/${jobId}`);
      if (!res.ok) return [];
      return await res.json();
    } catch (err) {
      console.warn('[API] getJobSkillRequirements error:', err.message);
      return [];
    }
  },

  // ─── Phase 4E.2: Multi-Skill Matching & Evidence Verification ───
  async getCandidateJobMatch(candidateId, jobId) {
    try {
      const url = jobId 
        ? `${API_BASE_URL}/skills/match/candidate/${candidateId}/job/${jobId}`
        : `${API_BASE_URL}/skills/match/candidate/${candidateId}`;
      const res = await authFetch(url);
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      console.warn('[API] getCandidateJobMatch error:', err.message);
      return null;
    }
  },

  async getJobCandidatesMatch(jobId, limit = 50) {
    try {
      const res = await authFetch(`${API_BASE_URL}/skills/match/job/${jobId}/candidates?limit=${limit}`);
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      console.warn('[API] getJobCandidatesMatch error:', err.message);
      return null;
    }
  },

  // ─── Phase 4E.3: Candidate Comparison Engine ───
  async compareCandidates(jobId, candidateIds) {
    try {
      const res = await authFetch(`${API_BASE_URL}/skills/compare`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          job_id: jobId,
          candidate_ids: candidateIds
        })
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.detail || `Comparison failed with status ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] compareCandidates error:', err.message);
      throw err;
    }
  },

  // ─── VERIFIED SKILL PASSPORT API CLIENT ─────────────────────────────────────
  async getCandidateSkillPassport(candidateId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/skills/passport/${encodeURIComponent(candidateId)}`);
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || `Failed to fetch skill passport (${res.status})`);
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] getCandidateSkillPassport error:', err.message);
      throw err;
    }
  },

  async getMySkillPassport() {
    try {
      const res = await authFetch(`${API_BASE_URL}/skills/passport/my-passport`);
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || `Failed to fetch my skill passport (${res.status})`);
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] getMySkillPassport error:', err.message);
      throw err;
    }
  },

  async verifyCandidateSkillManually(candidateId, candidateSkillId, payload = {}) {
    try {
      const res = await authFetch(
        `${API_BASE_URL}/skills/passport/${encodeURIComponent(candidateId)}/verify/${encodeURIComponent(candidateSkillId)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || `Manual verification failed (${res.status})`);
      }
      return await res.json();
    } catch (err) {
      console.error('[API] verifyCandidateSkillManually error:', err.message);
      throw err;
    }
  },

  // ─── EVIDENCE-BASED CANDIDATE SCORECARD API CLIENT ────────────────────────────
  async getCandidateScorecard(candidateId, jobId = null) {
    try {
      const url = jobId
        ? `${API_BASE_URL}/candidates/${encodeURIComponent(candidateId)}/jobs/${encodeURIComponent(jobId)}/scorecard`
        : `${API_BASE_URL}/candidates/${encodeURIComponent(candidateId)}/scorecard`;
      const res = await authFetch(url);
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || `Failed to fetch candidate scorecard (${res.status})`);
      }
      return await res.json();
    } catch (err) {
      console.warn('[API] getCandidateScorecard error:', err.message);
      throw err;
    }
  },

  // ─── AI Resume <-> Job Description Match Analyzer ──────────────────────────
  async analyzeResumeMatch(payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/resumes/match-analyzer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || `Resume match analysis failed (${res.status})`);
      }
      return await res.json();
    } catch (err) {
      console.error('[API] analyzeResumeMatch error:', err.message);
      throw err;
    }
  },

  async analyzeSpecificResumeMatch(resumeId, payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/resumes/${encodeURIComponent(resumeId)}/match-analyzer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || `Resume match analysis failed (${res.status})`);
      }
      return await res.json();
    } catch (err) {
      console.error('[API] analyzeSpecificResumeMatch error:', err.message);
      throw err;
    }
  },

  async getMatchAnalysesHistory() {
    try {
      const res = await authFetch(`${API_BASE_URL}/resumes/match-analyzer/history`);
      if (!res.ok) return [];
      return await res.json();
    } catch (err) {
      console.warn('[API] getMatchAnalysesHistory error:', err.message);
      return [];
    }
  },

  async getMatchAnalysis(analysisId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/resumes/match-analyzer/${encodeURIComponent(analysisId)}`);
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || `Analysis not found (${res.status})`);
      }
      return await res.json();
    } catch (err) {
      console.error('[API] getMatchAnalysis error:', err.message);
      throw err;
    }
  },

  async getLatestResumeJobAnalysis(resumeId, jobId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/resumes/${encodeURIComponent(resumeId)}/match-analyzer/job/${encodeURIComponent(jobId)}`);
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      console.warn('[API] getLatestResumeJobAnalysis error:', err.message);
      return null;
    }
  },

  async deleteMatchAnalysis(analysisId) {
    try {
      const res = await authFetch(`${API_BASE_URL}/resumes/match-analyzer/${encodeURIComponent(analysisId)}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || `Failed to delete analysis (${res.status})`);
      }
      return await res.json();
    } catch (err) {
      console.error('[API] deleteMatchAnalysis error:', err.message);
      throw err;
    }
  },

  // ─── Phase 4H: AI Job Description Builder API ──────────────────────────────
  async generateJobDescription(payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/jobs/generate-description`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || `Failed to generate job description (${res.status})`);
      }
      return await res.json();
    } catch (err) {
      console.error('[API] generateJobDescription error:', err.message);
      throw err;
    }
  },

  async refineJobDescription(payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/jobs/refine-description`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || `Failed to refine job description (${res.status})`);
      }
      return await res.json();
    } catch (err) {
      console.error('[API] refineJobDescription error:', err.message);
      throw err;
    }
  },

  async syncJobSkills(jobId, payload) {
    try {
      const res = await authFetch(`${API_BASE_URL}/jobs/${encodeURIComponent(jobId)}/sync-skills`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || `Failed to sync job skills (${res.status})`);
      }
      return await res.json();
    } catch (err) {
      console.error('[API] syncJobSkills error:', err.message);
      throw err;
    }
  },
  API_BASE_URL,
};

export { API_BASE_URL };
export default api;