-- Align persisted reviewer decisions with the domain's explicit start-review step.
BEGIN;

ALTER TABLE review_decisions DROP CONSTRAINT review_decisions_to_state_check;
ALTER TABLE review_decisions ADD CONSTRAINT review_decisions_to_state_check
  CHECK (to_state IN ('under_review', 'verified', 'rejected', 'referred',
    'submitted_to_official_channel', 'acknowledged', 'closed'));

CREATE INDEX signal_reports_queue_cursor_idx
  ON signal_reports (organisation_id, received_at DESC, id DESC)
  WHERE state IN ('received', 'under_review');

COMMIT;
