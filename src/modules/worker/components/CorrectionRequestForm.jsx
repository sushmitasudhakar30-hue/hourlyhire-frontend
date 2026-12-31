import { memo } from 'react';
import { AlertCircle, CheckCircle2, FileEdit, Send } from 'lucide-react';
import {
  CORRECTION_TYPES,
  formatScheduledTime,
  getCorrectionStatusMeta,
} from '../models/attendanceModel.js';

/**
 * Attendance Correction Request Form + Submitted Requests List (Point 5).
 */
const CorrectionRequestForm = memo(function CorrectionRequestForm({
  records,
  corrections,
  form,
  formErrors,
  isSubmitting,
  submitFeedback,
  onChangeField,
  onSubmit,
}) {
  return (
    <div className="wa-correction-grid">
      <section className="wa-card" aria-labelledby="correction-form-heading">
        <div>
          <span className="eyebrow">Request Adjustment</span>
          <h2 id="correction-form-heading" className="wa-card__title">
            Attendance Correction Request
          </h2>
        </div>

        {submitFeedback && (
          <div
            className={`wa-alert wa-alert--${submitFeedback.type}`}
            role={submitFeedback.type === 'error' ? 'alert' : 'status'}
          >
            {submitFeedback.type === 'error' ? (
              <AlertCircle size={18} aria-hidden="true" />
            ) : (
              <CheckCircle2 size={18} aria-hidden="true" />
            )}
            <span>{submitFeedback.message}</span>
          </div>
        )}

        <form className="wa-form" onSubmit={onSubmit} noValidate>
          <div className="wa-form-row">
            <div className="field">
              <label htmlFor="cor-shift">
                Shift Record <span aria-hidden="true">*</span>
              </label>
              <select
                id="cor-shift"
                value={form.shiftId}
                aria-invalid={Boolean(formErrors.shiftId)}
                onChange={(e) => onChangeField('shiftId', e.target.value)}
              >
                {records.map((rec) => (
                  <option key={rec.id} value={rec.id}>
                    {rec.dayLabel} — {rec.employerName}
                  </option>
                ))}
              </select>
              {formErrors.shiftId && <p className="field__error">{formErrors.shiftId}</p>}
            </div>

            <div className="field">
              <label htmlFor="cor-type">Correction Type</label>
              <select
                id="cor-type"
                value={form.correctionType}
                onChange={(e) => onChangeField('correctionType', e.target.value)}
              >
                {CORRECTION_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="wa-form-row">
            <div className="field">
              <label htmlFor="cor-checkin">Requested Check-In</label>
              <input
                id="cor-checkin"
                type="time"
                value={form.requestedCheckIn}
                onChange={(e) => onChangeField('requestedCheckIn', e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="cor-checkout">Requested Check-Out</label>
              <input
                id="cor-checkout"
                type="time"
                value={form.requestedCheckOut}
                aria-invalid={Boolean(formErrors.requestedCheckOut)}
                onChange={(e) => onChangeField('requestedCheckOut', e.target.value)}
              />
              {formErrors.requestedCheckOut && (
                <p className="field__error">{formErrors.requestedCheckOut}</p>
              )}
            </div>
          </div>

          <div className="field">
            <label htmlFor="cor-reason">
              Reason for Correction <span aria-hidden="true">*</span>
            </label>
            <textarea
              id="cor-reason"
              rows={3}
              maxLength={240}
              value={form.reason}
              aria-invalid={Boolean(formErrors.reason)}
              onChange={(e) => onChangeField('reason', e.target.value)}
              placeholder="Explain why the check-in, check-out, or break time needs adjustment..."
            />
            {formErrors.reason && <p className="field__error">{formErrors.reason}</p>}
          </div>

          <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
            <Send size={16} aria-hidden="true" />
            <span>{isSubmitting ? 'Submitting...' : 'Submit Correction Request'}</span>
          </button>
        </form>
      </section>

      <section className="wa-card" aria-labelledby="correction-list-heading">
        <div className="wa-card__header">
          <div>
            <span className="eyebrow">Submitted Requests</span>
            <h2 id="correction-list-heading" className="wa-card__title">
              Recent Correction Logs
            </h2>
          </div>
          <span className="tag tag--plain">{corrections.length} requests</span>
        </div>

        {corrections.length === 0 ? (
          <div className="empty-state empty-state--compact">
            <FileEdit size={24} aria-hidden="true" />
            <h3>No correction requests</h3>
            <p className="wa-placeholder__desc">
              Submitted attendance adjustments will appear here.
            </p>
          </div>
        ) : (
          <ul className="wa-correction-list">
            {corrections.map((item) => {
              const statusMeta = getCorrectionStatusMeta(item.status);
              return (
                <li key={item.id} className="wa-correction-item">
                  <div className="wa-correction-item__top">
                    <div>
                      <strong>
                        {item.dayLabel} • {item.employerName}
                      </strong>
                      <span className="wa-correction-item__id">{item.id}</span>
                    </div>
                    <span className={`wa-status-pill wa-status-pill--${statusMeta.tone}`}>
                      {statusMeta.label}
                    </span>
                  </div>
                  <p className="wa-correction-item__times">
                    Requested:{' '}
                    {item.requestedCheckIn ? formatScheduledTime(item.requestedCheckIn) : '--:--'}{' '}
                    to{' '}
                    {item.requestedCheckOut
                      ? formatScheduledTime(item.requestedCheckOut)
                      : '--:--'}
                  </p>
                  <p className="wa-correction-item__reason">{item.reason}</p>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
});

export default CorrectionRequestForm;
