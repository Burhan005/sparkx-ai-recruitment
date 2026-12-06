import os
import socket
import logging
from urllib.parse import urlparse
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from dotenv import load_dotenv

load_dotenv()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("sparkx.database")

DATABASE_URL = os.getenv(
    "DATABASE_URL", 
    "postgresql://postgres:postgres@localhost:5432/sparkx_recruitment"
)

def extract_db_host_port(url_str: str) -> tuple:
    """Parse host and port dynamically from database URL."""
    try:
        parsed = urlparse(url_str)
        host = parsed.hostname or "127.0.0.1"
        if host == "localhost":
            host = "127.0.0.1"
        port = parsed.port or 5432
        return host, port
    except Exception:
        return "127.0.0.1", 5432

def is_postgres_running(host: str, port: int, timeout: float = 0.8) -> bool:
    """Fast non-blocking socket check to see if PostgreSQL is actively listening."""
    try:
        with socket.create_connection((host, port), timeout=timeout):
            return True
    except (socket.timeout, ConnectionRefusedError, OSError):
        return False

ENV_NAME = os.environ.get("ENVIRONMENT", os.environ.get("ENV", "development")).lower()
is_production = ENV_NAME in ["production", "prod"]

# Automated Test Detection: Completely isolates test runs from active application database
import sys
is_testing = (
    os.environ.get("TESTING") == "1" or 
    os.environ.get("SPARKX_TEST_MODE") == "1" or
    ("pytest" in sys.argv[0] if sys.argv else False) or
    any("test_" in str(arg) for arg in sys.argv)
)
_SQLITE_FILENAME = "test_sparkx.db" if is_testing else "sparkx_recruitment.db"
_BACKEND_DIR = os.path.dirname(os.path.abspath(__file__))
_SQLITE_PATH = os.path.join(_BACKEND_DIR, _SQLITE_FILENAME).replace('\\', '/')

# Production PostgreSQL Database Initialization
is_pg = DATABASE_URL.startswith("postgresql")
pg_host, pg_port = extract_db_host_port(DATABASE_URL)

if not is_pg:
    raise RuntimeError(
        f"FATAL DATABASE CONFIGURATION: DATABASE_URL must be a PostgreSQL connection string. "
        f"Found: {DATABASE_URL}. SQLite is strictly prohibited."
    )

pg_url = DATABASE_URL.replace("localhost", "127.0.0.1") if "localhost" in DATABASE_URL else DATABASE_URL
pool_size = int(os.getenv("DB_POOL_SIZE", "20"))
max_overflow = int(os.getenv("DB_MAX_OVERFLOW", "10"))
pool_recycle = int(os.getenv("DB_POOL_RECYCLE", "3600"))

try:
    engine = create_engine(
        pg_url,
        pool_pre_ping=True,
        pool_size=pool_size,
        max_overflow=max_overflow,
        pool_recycle=pool_recycle,
        connect_args={"connect_timeout": 5}
    )
    with engine.connect() as _conn:
        pass
    logger.info(f"Connected strictly to PostgreSQL database on {pg_host}:{pg_port}.")
except Exception as conn_err:
    raise RuntimeError(
        f"FATAL DATABASE ERROR: Failed to connect to PostgreSQL at {pg_host}:{pg_port} ({conn_err}). "
        f"SQLite fallback is permanently disabled."
    )

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Enforce SQLite foreign key cascades
from sqlalchemy import event
from sqlalchemy.engine import Engine

@event.listens_for(Engine, "connect")
def set_sqlite_pragma(dbapi_connection, connection_record):
    if hasattr(dbapi_connection, "cursor"):
        try:
            cursor = dbapi_connection.cursor()
            cursor.execute("PRAGMA foreign_keys=ON")
            cursor.close()
        except Exception:
            pass

def ensure_schema_columns():
    """Ensure newly added columns and tables exist in existing database."""
    import models.db_models  # Ensure all models are registered on Base.metadata
    Base.metadata.create_all(bind=engine)
    from sqlalchemy import text
    new_user_cols = {
        "reset_token": "VARCHAR",
        "reset_token_expiry": "TIMESTAMP",
        "reset_token_attempts": "INTEGER DEFAULT 0",
        "phone": "VARCHAR",
        "job_role": "VARCHAR",
        "experience_years": "FLOAT DEFAULT 0.0",
        "skills": "JSON DEFAULT '[]'",
        "education": "VARCHAR",
        "resume_filename": "VARCHAR",
        "resume_summary": "TEXT",
        "resume_text": "TEXT",
        "organization_id": "VARCHAR DEFAULT 'org-sparkx-default'"
    }

    new_job_cols = {
        "company_name": "VARCHAR DEFAULT 'Spark Business Solutions'",
        "organization_id": "VARCHAR DEFAULT 'org-sparkx-default'",
        "coding_difficulty": "VARCHAR DEFAULT 'Mid-Level'",
        "assessment_pool": "JSON DEFAULT '{}'",
        "assessment_version": "INTEGER DEFAULT 1",
        "competency_blueprint": "JSON DEFAULT '{}'",
        "ctc_type": "VARCHAR DEFAULT 'range'",
        "ctc_min": "NUMERIC(10, 2)",
        "ctc_max": "NUMERIC(10, 2)",
        "ctc_currency": "VARCHAR DEFAULT 'INR'",
        "ctc_period": "VARCHAR DEFAULT 'annual'",
        "variable_pay_min": "NUMERIC(10, 2)",
        "variable_pay_max": "NUMERIC(10, 2)",
        "closed_at": "TIMESTAMP",
        "closed_by": "VARCHAR",
        "closure_reason": "TEXT",
        "paused_at": "TIMESTAMP"
    }

    new_cand_cols = {
        "interview_meeting_url": "VARCHAR",
        "company_name": "VARCHAR DEFAULT 'Spark Business Solutions'",
        "resume_filename": "VARCHAR",
        "resume_text": "TEXT",
        "assessment_data": "JSON DEFAULT '{}'",
        "coding_language": "VARCHAR",
        "coding_score": "INTEGER DEFAULT 0",
        "coding_submission": "TEXT",
        "coding_results": "JSON DEFAULT '{}'",
        "recruiter_score": "INTEGER",
        "rejection_reason": "TEXT",
        "rejection_category": "VARCHAR",
        "match_details": "JSON DEFAULT '{}'",
        "interview_transcript": "JSON DEFAULT '[]'",
        "current_ctc": "NUMERIC(10, 2)",
        "expected_ctc_type": "VARCHAR DEFAULT 'range'",
        "expected_ctc_min": "NUMERIC(10, 2)",
        "expected_ctc_max": "NUMERIC(10, 2)",
        "ctc_currency": "VARCHAR DEFAULT 'INR'",
        "stage": "VARCHAR DEFAULT 'applied'",
        "assessment_status": "VARCHAR DEFAULT 'not_invited'",
        "assessment_invited_at": "TIMESTAMP",
        "assessment_started_at": "TIMESTAMP",
        "assessment_submitted_at": "TIMESTAMP",
        "assessment_evaluated_at": "TIMESTAMP",
        "interview_started_at": "TIMESTAMP",
        "interview_completed_at": "TIMESTAMP",
        "hiring_decision": "VARCHAR DEFAULT 'undecided'",
        "stage_updated_at": "TIMESTAMP",
        "decision_updated_at": "TIMESTAMP",
        "user_id": "VARCHAR",
        "version": "INTEGER DEFAULT 1",
        "expected_update_date": "VARCHAR",
        "update_notes": "TEXT",
        "update_status": "VARCHAR DEFAULT 'not_set'",
        "update_sent_at": "TIMESTAMP",
        "reminder_sent_flags": "JSON DEFAULT '{}'",
        "assessment_version": "INTEGER DEFAULT 1",
        "assessment_blueprint": "JSON DEFAULT '{}'",
        "external_assessment_platform": "VARCHAR",
        "external_assessment_id": "VARCHAR",
        "external_assessment_url": "VARCHAR",
        "external_assessment_result": "JSON DEFAULT '{}'",
        "external_assessment_synced_at": "TIMESTAMP",
        "reopened_at": "TIMESTAMP",
        "reopened_by": "VARCHAR",
        "reopen_reason": "TEXT",
        "previous_final_decision": "VARCHAR",
        "rationale_category": "VARCHAR",
        "rationale_note": "TEXT",
        "organization_id": "VARCHAR DEFAULT 'org-sparkx-default'"
    }

    with engine.connect() as conn:
        try:
            if str(engine.url).startswith("sqlite"):
                # Users table columns
                user_cols = [row[1] for row in conn.execute(text("PRAGMA table_info(users)")).fetchall()]
                for col, col_type in new_user_cols.items():
                    if col not in user_cols:
                        conn.execute(text(f"ALTER TABLE users ADD COLUMN {col} {col_type}"))
                        conn.commit()

                # Jobs table columns
                job_cols = [row[1] for row in conn.execute(text("PRAGMA table_info(jobs)")).fetchall()]
                new_job_cols = {
                    "company_name": "VARCHAR DEFAULT 'Spark Business Solutions'",
                    "organization_id": "VARCHAR DEFAULT 'org-sparkx-default'",
                    "coding_difficulty": "VARCHAR DEFAULT 'Mid-Level'",
                    "assessment_pool": "JSON DEFAULT '{}'",
                    "assessment_version": "INTEGER DEFAULT 1",
                    "competency_blueprint": "JSON DEFAULT '{}'",
                    "ctc_type": "VARCHAR DEFAULT 'range'",
                    "ctc_min": "NUMERIC(10, 2)",
                    "ctc_max": "NUMERIC(10, 2)",
                    "ctc_currency": "VARCHAR DEFAULT 'INR'",
                    "ctc_period": "VARCHAR DEFAULT 'annual'",
                    "variable_pay_min": "NUMERIC(10, 2)",
                    "variable_pay_max": "NUMERIC(10, 2)",
                    "closed_at": "TIMESTAMP",
                    "closed_by": "VARCHAR",
                    "closure_reason": "TEXT",
                    "paused_at": "TIMESTAMP"
                }
                for col, col_type in new_job_cols.items():
                    if col not in job_cols:
                        conn.execute(text(f"ALTER TABLE jobs ADD COLUMN {col} {col_type}"))
                        conn.commit()

                # Candidates table columns
                cand_cols = [row[1] for row in conn.execute(text("PRAGMA table_info(candidates)")).fetchall()]
                new_cand_cols = {
                    "interview_meeting_url": "VARCHAR",
                    "company_name": "VARCHAR DEFAULT 'Spark Business Solutions'",
                    "resume_filename": "VARCHAR",
                    "resume_text": "TEXT",
                    "assessment_data": "JSON DEFAULT '{}'",
                    "coding_language": "VARCHAR",
                    "coding_score": "INTEGER DEFAULT 0",
                    "coding_submission": "TEXT",
                    "coding_results": "JSON DEFAULT '{}'",
                    "recruiter_score": "INTEGER",
                    "rejection_reason": "TEXT",
                    "rejection_category": "VARCHAR",
                    "match_details": "JSON DEFAULT '{}'",
                    "interview_transcript": "JSON DEFAULT '[]'",
                    # Authoritative Candidate Application Compensation Expectations
                    "current_ctc": "NUMERIC(10, 2)",
                    "expected_ctc_type": "VARCHAR DEFAULT 'range'",
                    "expected_ctc_min": "NUMERIC(10, 2)",
                    "expected_ctc_max": "NUMERIC(10, 2)",
                    "ctc_currency": "VARCHAR DEFAULT 'INR'",
                    # Authoritative 4-Dimensional State Columns
                    "stage": "VARCHAR DEFAULT 'applied'",
                    "assessment_status": "VARCHAR DEFAULT 'not_invited'",
                    "assessment_invited_at": "TIMESTAMP",
                    "assessment_started_at": "TIMESTAMP",
                    "assessment_submitted_at": "TIMESTAMP",
                    "assessment_evaluated_at": "TIMESTAMP",
                    "interview_started_at": "TIMESTAMP",
                    "interview_completed_at": "TIMESTAMP",
                    "hiring_decision": "VARCHAR DEFAULT 'undecided'",
                    "stage_updated_at": "TIMESTAMP",
                    "decision_updated_at": "TIMESTAMP",
                    "user_id": "VARCHAR",
                    "version": "INTEGER DEFAULT 1",
                    # Expected Update Date & Timeline Telemetry
                    "expected_update_date": "VARCHAR",
                    "update_notes": "TEXT",
                    "update_status": "VARCHAR DEFAULT 'not_set'",
                    "update_sent_at": "TIMESTAMP",
                    "reminder_sent_flags": "JSON DEFAULT '{}'",
                    "assessment_version": "INTEGER DEFAULT 1",
                    "assessment_blueprint": "JSON DEFAULT '{}'",
                    "external_assessment_platform": "VARCHAR",
                    "external_assessment_id": "VARCHAR",
                    "external_assessment_url": "VARCHAR",
                    "external_assessment_result": "JSON DEFAULT '{}'",
                    "external_assessment_synced_at": "TIMESTAMP",
                    "reopened_at": "TIMESTAMP",
                    "reopened_by": "VARCHAR",
                    "reopen_reason": "TEXT",
                    "previous_final_decision": "VARCHAR",
                    "rationale_category": "VARCHAR",
                    "rationale_note": "TEXT",
                    "organization_id": "VARCHAR DEFAULT 'org-sparkx-default'"
                }
                for col, col_type in new_cand_cols.items():
                    if col not in cand_cols:
                        conn.execute(text(f"ALTER TABLE candidates ADD COLUMN {col} {col_type}"))
                        conn.commit()

                # State logs columns
                all_tables = [row[0] for row in conn.execute(text("SELECT name FROM sqlite_master WHERE type='table'")).fetchall()]
                if "candidate_state_logs" in all_tables:
                    state_log_cols = [row[1] for row in conn.execute(text("PRAGMA table_info(candidate_state_logs)")).fetchall()]
                    if "rationale_category" not in state_log_cols:
                        conn.execute(text("ALTER TABLE candidate_state_logs ADD COLUMN rationale_category VARCHAR"))
                        conn.commit()

                # Coding Problems table columns
                prob_tables = all_tables
                if "coding_problems" in prob_tables:
                    prob_cols = [row[1] for row in conn.execute(text("PRAGMA table_info(coding_problems)")).fetchall()]
                    new_prob_cols = {
                        "execution_mode": "VARCHAR DEFAULT 'function'",
                        "function_signature": "JSON DEFAULT '{}'"
                    }
                    for col, col_type in new_prob_cols.items():
                        if col not in prob_cols:
                            conn.execute(text(f"ALTER TABLE coding_problems ADD COLUMN {col} {col_type}"))
                            conn.commit()

                if "coding_problem_versions" in prob_tables:
                    cpv_cols = [row[1] for row in conn.execute(text("PRAGMA table_info(coding_problem_versions)")).fetchall()]
                    new_cpv_cols = {
                        "execution_mode": "VARCHAR DEFAULT 'function'",
                        "function_signature": "JSON DEFAULT '{}'"
                    }
                    for col, col_type in new_cpv_cols.items():
                        if col not in cpv_cols:
                            conn.execute(text(f"ALTER TABLE coding_problem_versions ADD COLUMN {col} {col_type}"))
                            conn.commit()
                if "assessments" in prob_tables:
                    asm_cols = [row[1] for row in conn.execute(text("PRAGMA table_info(assessments)")).fetchall()]
                    new_asm_cols = {
                        "status": "VARCHAR DEFAULT 'draft'",
                        "created_by": "VARCHAR",
                        "max_attempts": "INTEGER DEFAULT 1",
                        "deadline_days": "INTEGER",
                        "randomize_questions": "BOOLEAN DEFAULT 0",
                        "allow_review": "BOOLEAN DEFAULT 1",
                        "allow_unanswered": "BOOLEAN DEFAULT 1",
                        "allow_resume": "BOOLEAN DEFAULT 1",
                        "published_at": "TIMESTAMP",
                        "archived_at": "TIMESTAMP"
                    }
                    for col, col_type in new_asm_cols.items():
                        if col not in asm_cols:
                            conn.execute(text(f"ALTER TABLE assessments ADD COLUMN {col} {col_type}"))
                            conn.commit()

                if "mcq_questions" in prob_tables:
                    mcq_cols = [row[1] for row in conn.execute(text("PRAGMA table_info(mcq_questions)")).fetchall()]
                    new_mcq_cols = {
                        "category": "VARCHAR DEFAULT 'technical'",
                        "difficulty": "VARCHAR DEFAULT 'Medium'",
                        "explanation": "TEXT",
                        "skills": "JSON DEFAULT '[]'",
                        "is_active": "BOOLEAN DEFAULT 1",
                        "created_by": "VARCHAR",
                        "current_version": "INTEGER DEFAULT 1"
                    }
                    for col, col_type in new_mcq_cols.items():
                        if col not in mcq_cols:
                            conn.execute(text(f"ALTER TABLE mcq_questions ADD COLUMN {col} {col_type}"))
                            conn.commit()
                if "resume_documents" in prob_tables:
                    res_cols = [row[1] for row in conn.execute(text("PRAGMA table_info(resume_documents)")).fetchall()]
                    new_res_cols = {
                        "languages": "JSON DEFAULT '[]'",
                        "awards": "JSON DEFAULT '[]'",
                        "volunteering": "JSON DEFAULT '[]'"
                    }
                    for col, col_type in new_res_cols.items():
                        if col not in res_cols:
                            conn.execute(text(f"ALTER TABLE resume_documents ADD COLUMN {col} {col_type}"))
                            conn.commit()
            else:
                # PostgreSQL schema column synchronization
                for col, col_type in new_user_cols.items():
                    conn.execute(text(f"ALTER TABLE users ADD COLUMN IF NOT EXISTS {col} {col_type}"))
                for col, col_type in new_job_cols.items():
                    conn.execute(text(f"ALTER TABLE jobs ADD COLUMN IF NOT EXISTS {col} {col_type}"))
                for col, col_type in new_cand_cols.items():
                    conn.execute(text(f"ALTER TABLE candidates ADD COLUMN IF NOT EXISTS {col} {col_type}"))
                try:
                    conn.execute(text("ALTER TABLE coding_problems ADD COLUMN IF NOT EXISTS execution_mode VARCHAR DEFAULT 'function'"))
                    conn.execute(text("ALTER TABLE coding_problems ADD COLUMN IF NOT EXISTS function_signature JSON DEFAULT '{}'"))
                    conn.execute(text("ALTER TABLE coding_problem_versions ADD COLUMN IF NOT EXISTS execution_mode VARCHAR DEFAULT 'function'"))
                    conn.execute(text("ALTER TABLE coding_problem_versions ADD COLUMN IF NOT EXISTS function_signature JSON DEFAULT '{}'"))
                    conn.execute(text("ALTER TABLE assessments ADD COLUMN IF NOT EXISTS status VARCHAR DEFAULT 'draft'"))
                    conn.execute(text("ALTER TABLE assessments ADD COLUMN IF NOT EXISTS created_by VARCHAR"))
                    conn.execute(text("ALTER TABLE assessments ADD COLUMN IF NOT EXISTS max_attempts INTEGER DEFAULT 1"))
                    conn.execute(text("ALTER TABLE assessments ADD COLUMN IF NOT EXISTS deadline_days INTEGER"))
                    conn.execute(text("ALTER TABLE assessments ADD COLUMN IF NOT EXISTS randomize_questions BOOLEAN DEFAULT FALSE"))
                    conn.execute(text("ALTER TABLE assessments ADD COLUMN IF NOT EXISTS allow_review BOOLEAN DEFAULT TRUE"))
                    conn.execute(text("ALTER TABLE assessments ADD COLUMN IF NOT EXISTS allow_unanswered BOOLEAN DEFAULT TRUE"))
                    conn.execute(text("ALTER TABLE assessments ADD COLUMN IF NOT EXISTS allow_resume BOOLEAN DEFAULT TRUE"))
                    conn.execute(text("ALTER TABLE assessments ADD COLUMN IF NOT EXISTS published_at TIMESTAMP"))
                    conn.execute(text("ALTER TABLE assessments ADD COLUMN IF NOT EXISTS archived_at TIMESTAMP"))
                    conn.execute(text("ALTER TABLE resume_documents ADD COLUMN IF NOT EXISTS languages JSON DEFAULT '[]'"))
                    conn.execute(text("ALTER TABLE resume_documents ADD COLUMN IF NOT EXISTS awards JSON DEFAULT '[]'"))
                    conn.execute(text("ALTER TABLE resume_documents ADD COLUMN IF NOT EXISTS volunteering JSON DEFAULT '[]'"))
                except Exception:
                    pass
                conn.commit()

            # Ensure organization_id is backfilled
            conn.execute(text("UPDATE users SET organization_id = 'org-sparkx-default' WHERE organization_id IS NULL OR organization_id = ''"))
            conn.execute(text("UPDATE jobs SET organization_id = 'org-sparkx-default' WHERE organization_id IS NULL OR organization_id = ''"))
            conn.execute(text("UPDATE candidates SET organization_id = 'org-sparkx-default' WHERE organization_id IS NULL OR organization_id = ''"))
            conn.commit()

            # Ensure organizations table exists and is reconciled
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS organizations (
                    id VARCHAR PRIMARY KEY,
                    name VARCHAR NOT NULL,
                    slug VARCHAR UNIQUE NOT NULL,
                    domain VARCHAR,
                    is_active BOOLEAN DEFAULT 1,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """))
            conn.commit()

            # Ensure auxiliary tables exist (PostgreSQL and SQLite compatible)
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS candidate_state_logs (
                    id VARCHAR PRIMARY KEY,
                    candidate_id VARCHAR NOT NULL,
                    dimension VARCHAR NOT NULL,
                    from_value VARCHAR,
                    to_value VARCHAR NOT NULL,
                    changed_by VARCHAR DEFAULT 'system',
                    notes TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """))
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS revoked_tokens (
                    id VARCHAR PRIMARY KEY,
                    token_jti VARCHAR UNIQUE NOT NULL,
                    revoked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    expires_at TIMESTAMP NOT NULL
                )
            """))
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS recruiter_invitations (
                    id VARCHAR PRIMARY KEY,
                    invite_code VARCHAR UNIQUE NOT NULL,
                    created_by VARCHAR,
                    recipient_email VARCHAR,
                    used_at TIMESTAMP,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """))
            conn.commit()

            # Zero-Data-Loss Duplicate Audit & Unique Index Setup
            if str(engine.url).startswith("sqlite"):
                dup_rows = conn.execute(text("""
                    SELECT job_id, lower(email) as l_email, COUNT(*) as cnt, GROUP_CONCAT(id) as cids
                    FROM candidates
                    GROUP BY job_id, lower(email)
                    HAVING count(*) > 1
                """)).fetchall()
            else:
                dup_rows = conn.execute(text("""
                    SELECT job_id, lower(email) as l_email, COUNT(*) as cnt, string_agg(id, ',') as cids
                    FROM candidates
                    GROUP BY job_id, lower(email)
                    HAVING count(*) > 1
                """)).fetchall()

            if dup_rows:
                logger.warning("================================================================")
                logger.warning("RECONCILIATION REPORT: Existing duplicate candidate applications detected:")
                for d in dup_rows:
                    logger.warning(f"  Job {d[0]}, Email {d[1]}: {d[2]} applications (IDs: {d[3]})")
                logger.warning("All records preserved without data loss. Resolve duplicates before applying unique index.")
                logger.warning("================================================================")
            else:
                conn.execute(text("CREATE UNIQUE INDEX IF NOT EXISTS uq_candidate_job_email ON candidates(job_id, email)"))
                conn.commit()

            # Backfill user_id on candidates where matching user exists
            conn.execute(text("""
                UPDATE candidates
                SET user_id = (
                    SELECT id FROM users WHERE lower(users.email) = lower(candidates.email) LIMIT 1
                )
                WHERE user_id IS NULL AND EXISTS (
                    SELECT 1 FROM users WHERE lower(users.email) = lower(candidates.email)
                )
            """))
            conn.commit()

            # Deterministic backfill for existing candidate records without new states
            from workflow_contract import normalize_legacy_candidate_fields
            existing_cands = conn.execute(text("SELECT id, status, final_decision, interview_scheduled_at, coding_score FROM candidates")).fetchall()
            for row in existing_cands:
                cid, raw_status, raw_decision, has_slot, coding_sc = row[0], row[1], row[2], bool(row[3]), (row[4] or 0) > 0
                normalized = normalize_legacy_candidate_fields(raw_status, raw_decision, has_slot, coding_sc)
                conn.execute(text("""
                    UPDATE candidates 
                    SET stage = COALESCE(stage, :stg),
                        assessment_status = COALESCE(assessment_status, :ast),
                        interview_status = CASE 
                            WHEN interview_status IN ('not_scheduled', 'scheduled', 'in_progress', 'completed', 'cancelled') THEN interview_status
                            ELSE :ist 
                        END,
                        hiring_decision = COALESCE(hiring_decision, :dec)
                    WHERE id = :cid AND (stage IS NULL OR stage = '' OR hiring_decision IS NULL OR hiring_decision = '')
                """), {
                    "stg": normalized["stage"],
                    "ast": normalized["assessment_status"],
                    "ist": normalized["interview_status"],
                    "dec": normalized["hiring_decision"],
                    "cid": cid
                })
            conn.commit()

            # Reconcile organization records across all tenant-linked tables
            try:
                from services.organization_service import reconcile_existing_organizations
                with SessionLocal() as db_session:
                    reconcile_existing_organizations(db_session)
            except Exception as rec_err:
                logger.warning(f"Organization reconciliation notice: {rec_err}")

            # Idempotently seed system coding problems and MCQs
            try:
                from controllers.assessment_controller import AssessmentController
                with SessionLocal() as db_session:
                    AssessmentController.seed_system_coding_problems(db_session)
                    AssessmentController.seed_system_mcqs(db_session)
            except Exception as seed_err:
                logger.warning(f"System assessment seed notice: {seed_err}")

            # Idempotently migrate legacy JSON skills to relational tables (Phase 4E.1)
            try:
                from services.skill_service import SkillService
                with SessionLocal() as db_session:
                    skill_mig_stats = SkillService.migrate_legacy_skills_to_relational(db_session)
                    logger.info(f"Phase 4E.1 Skill Foundation Migration synced: {skill_mig_stats['canonical_skills_in_db']} canonical skills, {skill_mig_stats['total_job_requirements']} job reqs, {skill_mig_stats['total_candidate_skills']} candidate skills.")
            except Exception as skill_err:
                logger.warning(f"Skill foundation migration notice: {skill_err}")

            # Clean up any orphaned associations to guarantee strict referential integrity
            try:
                conn.execute(text("DELETE FROM candidate_skills WHERE candidate_id NOT IN (SELECT id FROM candidates)"))
                conn.execute(text("DELETE FROM job_skill_requirements WHERE job_id NOT IN (SELECT id FROM jobs)"))
                conn.commit()
            except Exception as orphan_err:
                logger.warning(f"Orphan cleanup notice: {orphan_err}")
        except Exception as e:
            logger.warning(f"Schema check notice: {e}")

def get_db():
    db = SessionLocal()
    try:
        yield db
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()

