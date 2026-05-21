"use client";
import { useState, useRef, useCallback } from "react";

const UploadIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ImageIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21 15 16 10 5 21" />
  </svg>
);

/**
 * CreatePostModal
 *
 * Props:
 *   isOpen    {boolean}  – controls visibility
 *   onClose   {function} – called when the modal should close
 *   onSubmit  {function} – called with { title, description, image } on post
 *   upload    {boolean}  – indicates if an image is being uploaded
 *   progress  {number}   – upload progress percentage
 */
export default function CreatePost({ isOpen, onClose, onSubmit, upload, progress }) {
  const [title, setTitle]               = useState("");
  const [description, setDescription]   = useState("");
  const [image, setImage]               = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isDragging, setIsDragging]     = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted]       = useState(false);
  const [activeField, setActiveField]   = useState(null);
  const fileRef = useRef(null);

  const titleLimit = 100;
  const charLimit  = 300;

  const handleImage = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setImage(file);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    handleImage(e.dataTransfer.files[0]);
  }, []);

  const handleDragOver  = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => setIsDragging(false);
  const removeImage     = () => { setImage(null); setImagePreview(null); };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setImage(null);
    setImagePreview(null);
    setSubmitted(false);
    setIsSubmitting(false);
  };

  const handleSubmit = async () => {
    if (!title.trim()) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1800));
    setIsSubmitting(false);
    setSubmitted(true);
    // this is the onSubmit data
    onSubmit?.({ title, description, image });
    await new Promise((r) => setTimeout(r, 2000));
    setSubmitted(false);
    resetForm();
    onClose?.();
  };

  const handleClose = () => {
    resetForm();
    onClose?.();
  };

  const titlePct       = (title.length / titleLimit) * 100;
  const descPct        = (description.length / charLimit) * 100;
  const titleNearLimit = title.length > titleLimit * 0.9;
  const descNearLimit  = description.length > charLimit * 0.9;

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ── Overlay ─────────────────────────────────────────────── */
        .cp-overlay {
          position: fixed;
          inset: 0;
          z-index: 999;
          background: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          animation: overlayIn 0.22s ease forwards;
        }
        @keyframes overlayIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        /* ── Modal ───────────────────────────────────────────────── */
        .cp-modal {
          width: 100%;
          max-width: 540px;
          background: #1a1a1b;
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.07);
          overflow: hidden;
          position: relative;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          box-shadow:
            0 32px 80px rgba(0, 0, 0, 0.85),
            0 0 0 1px rgba(255, 69, 0, 0.08);
          animation: modalIn 0.38s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.87) translateY(24px); }
          to   { opacity: 1; transform: scale(1)    translateY(0);    }
        }

        /* Shimmer top bar */
        .cp-modal::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, #ff4500, #ff6a00, #ffb347, #ff4500);
          background-size: 200% 100%;
          animation: shimmer 2.5s linear infinite;
        }
        @keyframes shimmer {
          0%   { background-position: 0%   0%; }
          100% { background-position: 200% 0%; }
        }

        /* ── Header ──────────────────────────────────────────────── */
        .cp-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 22px 24px 18px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }
        .cp-header-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .cp-logo {
          width: 38px;
          height: 38px;
          background: linear-gradient(135deg, #ff4500, #ff6a00);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 19px;
          flex-shrink: 0;
          animation: logoPulse 2.5s ease-in-out infinite;
        }
        @keyframes logoPulse {
          0%, 100% { box-shadow: 0 0 14px rgba(255, 69,  0, 0.45); }
          50%       { box-shadow: 0 0 28px rgba(255, 69,  0, 0.80); }
        }
        .cp-company {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #ff4500;
          margin-bottom: 3px;
        }
        .cp-title {
          font-size: 16px;
          font-weight: 700;
          color: #fff;
          letter-spacing: -0.01em;
        }
        .cp-close {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.04);
          color: rgba(255, 255, 255, 0.45);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.22s ease;
          flex-shrink: 0;
        }
        .cp-close:hover {
          background: rgba(255, 69, 0, 0.15);
          border-color: rgba(255, 69, 0, 0.4);
          color: #ff4500;
          transform: rotate(90deg);
        }

        /* ── Body ────────────────────────────────────────────────── */
        .cp-body {
          display: flex;
          flex-direction: column;
          gap: 18px;
          padding: 20px 24px 8px;
        }

        /* ── Field ───────────────────────────────────────────────── */
        .cp-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
          opacity: 0;
          animation: fieldIn 0.4s ease forwards;
        }
        .cp-field:nth-child(1) { animation-delay: 0.06s; }
        .cp-field:nth-child(2) { animation-delay: 0.13s; }
        .cp-field:nth-child(3) { animation-delay: 0.20s; }
        @keyframes fieldIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0);    }
        }

        .cp-label {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.38);
        }
        .cp-label-count {
          font-weight: 400;
          letter-spacing: 0;
          text-transform: none;
        }

        .cp-input,
        .cp-textarea {
          width: 100%;
          background: rgba(255, 255, 255, 0.04);
          border: 1.5px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          padding: 11px 14px;
          color: #fff;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          font-size: 14px;
          font-weight: 400;
          resize: none;
          outline: none;
          transition: border-color 0.22s ease, background 0.22s ease, box-shadow 0.22s ease;
          caret-color: #ff4500;
        }
        .cp-input::placeholder,
        .cp-textarea::placeholder { color: rgba(255, 255, 255, 0.2); }

        .cp-input:focus,
        .cp-textarea:focus,
        .cp-input.focused,
        .cp-textarea.focused {
          border-color: rgba(255, 69, 0, 0.5);
          background: rgba(255, 69, 0, 0.03);
          box-shadow: 0 0 0 3px rgba(255, 69, 0, 0.09);
        }
        .cp-textarea { min-height: 96px; line-height: 1.6; }

        /* Char progress bar */
        .cp-bar {
          height: 2px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 2px;
          overflow: hidden;
          margin-top: 3px;
        }
        .cp-bar-fill {
          height: 100%;
          border-radius: 2px;
          transition: width 0.15s ease, background 0.2s ease;
        }

        /* ── Drop zone ───────────────────────────────────────────── */
        .cp-drop {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 28px 20px;
          border: 1.5px dashed rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.02);
          cursor: pointer;
          transition: border-color 0.22s, background 0.22s, transform 0.22s, box-shadow 0.22s;
        }
        .cp-drop:hover {
          border-color: rgba(255, 69, 0, 0.45);
          background: rgba(255, 69, 0, 0.04);
        }
        .cp-drop.dragging {
          border-color: rgba(255, 69, 0, 0.55);
          background: rgba(255, 69, 0, 0.06);
          transform: scale(1.01);
          box-shadow: 0 0 0 3px rgba(255, 69, 0, 0.12);
        }
        .cp-drop-icon {
          color: rgba(255, 255, 255, 0.28);
          transition: color 0.2s, transform 0.2s;
        }
        .cp-drop:hover .cp-drop-icon,
        .cp-drop.dragging .cp-drop-icon {
          color: #ff4500;
          transform: translateY(-4px);
        }
        .cp-drop-text { font-size: 13px; color: rgba(255, 255, 255, 0.32); text-align: center; }
        .cp-drop-sub  { font-size: 11px; color: rgba(255, 255, 255, 0.18); }
        .cp-drop-btn {
          margin-top: 4px;
          padding: 5px 16px;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: transparent;
          color: rgba(255, 255, 255, 0.4);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        .cp-drop-btn:hover {
          border-color: #ff4500;
          color: #ff4500;
          background: rgba(255, 69, 0, 0.08);
        }

        /* ── Image preview ───────────────────────────────────────── */
        .cp-preview {
          position: relative;
          border-radius: 10px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.07);
          animation: previewIn 0.32s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        @keyframes previewIn {
          from { opacity: 0; transform: scale(0.93); }
          to   { opacity: 1; transform: scale(1);    }
        }
        .cp-preview img {
          width: 100%;
          max-height: 210px;
          object-fit: cover;
          display: block;
        }
        .cp-preview-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.65), transparent 55%);
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          padding: 12px;
          opacity: 0;
          transition: opacity 0.2s ease;
        }
        .cp-preview:hover .cp-preview-overlay { opacity: 1; }
        .cp-preview-name {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          color: rgba(255, 255, 255, 0.65);
        }
        .cp-preview-remove {
          padding: 4px 12px;
          border-radius: 20px;
          background: rgba(255, 69, 0, 0.85);
          border: none;
          color: #fff;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
        }
        .cp-preview-remove:hover {
          background: #ff4500;
          transform: scale(1.05);
        }

        /* ── Footer ──────────────────────────────────────────────── */
        .cp-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 10px;
          padding: 14px 24px 22px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          margin-top: 12px;
        }
        .cp-btn-cancel {
          padding: 9px 20px;
          border-radius: 20px;
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.45);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s;
        }
        .cp-btn-cancel:hover {
          border-color: rgba(255, 255, 255, 0.28);
          color: rgba(255, 255, 255, 0.78);
        }
        .cp-btn-post {
          position: relative;
          overflow: hidden;
          padding: 9px 28px;
          border-radius: 20px;
          background: linear-gradient(135deg, #ff4500, #ff6a00);
          border: none;
          color: #fff;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.02em;
          cursor: pointer;
          transition: transform 0.22s, box-shadow 0.22s, opacity 0.22s;
          display: flex;
          align-items: center;
          gap: 7px;
        }
        .cp-btn-post::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.16), transparent);
          opacity: 0;
          transition: opacity 0.2s;
        }
        .cp-btn-post:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 6px 22px rgba(255, 69, 0, 0.52);
        }
        .cp-btn-post:hover:not(:disabled)::after { opacity: 1; }
        .cp-btn-post:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        /* Spinner */
        .cp-spinner {
          width: 13px;
          height: 13px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.65s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* Success pop */
        .cp-success {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          animation: successPop 0.28s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        @keyframes successPop {
          from { transform: scale(0.6); opacity: 0; }
          to   { transform: scale(1);   opacity: 1; }
        }
      `}</style>

      <div
        className="cp-overlay"
        onClick={(e) => e.target === e.currentTarget && handleClose()}
      >
        <div className="cp-modal">

          {/* Header */}
          <div className="cp-header">
            <div className="cp-header-left">
              <div className="cp-logo">🤖</div>
              <div>
                <div className="cp-company">Nexora</div>
                <div className="cp-title">Create a Post</div>
              </div>
            </div>
            <button className="cp-close" onClick={handleClose}>
              <CloseIcon />
            </button>
          </div>

          {/* Fields */}
          <div className="cp-body">

            {/* Title */}
            <div className="cp-field">
              <div className="cp-label">
                <span>Title</span>
                <span
                  className="cp-label-count"
                  style={{ color: titleNearLimit ? "#ff4500" : "" }}
                >
                  {title.length}/{titleLimit}
                </span>
              </div>
              <input
                className={`cp-input${activeField === "title" ? " focused" : ""}`}
                placeholder="An interesting title catches eyes..."
                value={title}
                maxLength={titleLimit}
                onFocus={() => setActiveField("title")}
                onBlur={() => setActiveField(null)}
                onChange={(e) => setTitle(e.target.value)}
              />
              <div className="cp-bar">
                <div
                  className="cp-bar-fill"
                  style={{
                    width: `${titlePct}%`,
                    background: titleNearLimit
                      ? "linear-gradient(90deg,#ff4500,#ff0000)"
                      : "linear-gradient(90deg,#ff4500,#ff6a00)",
                  }}
                />
              </div>
            </div>

            {/* Description */}
            <div className="cp-field">
              <div className="cp-label">
                <span>Description</span>
                <span
                  className="cp-label-count"
                  style={{ color: descNearLimit ? "#ff4500" : "" }}
                >
                  {description.length}/{charLimit}
                </span>
              </div>
              <textarea
                className={`cp-textarea${activeField === "desc" ? " focused" : ""}`}
                placeholder="Tell the community what's on your mind..."
                value={description}
                maxLength={charLimit}
                rows={4}
                onFocus={() => setActiveField("desc")}
                onBlur={() => setActiveField(null)}
                onChange={(e) => setDescription(e.target.value)}
              />
              <div className="cp-bar">
                <div
                  className="cp-bar-fill"
                  style={{
                    width: `${descPct}%`,
                    background: descNearLimit
                      ? "linear-gradient(90deg,#ff4500,#ff0000)"
                      : "linear-gradient(90deg,#ff4500,#ff6a00)",
                  }}
                />
              </div>
            </div>

            {/* Image */}
            <div className="cp-field">
              <div className="cp-label">
                <span>Image</span>
                <span className="cp-label-count">optional</span>
              </div>

              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={(e) => handleImage(e.target.files[0])}
              />

              {!imagePreview ? (
                <div
                  className={`cp-drop${isDragging ? " dragging" : ""}`}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => fileRef.current?.click()}
                >
                  <div className="cp-drop-icon"><UploadIcon /></div>
                  <p className="cp-drop-text">Drag & drop or click to upload</p>
                  <p className="cp-drop-sub">PNG, JPG, GIF, WEBP · Max 20MB</p>
                  <button
                    className="cp-drop-btn"
                    onClick={(e) => { e.stopPropagation(); fileRef.current?.click(); }}
                  >
                    Browse Files
                  </button>
                </div>
              ) : (
                <div className="cp-preview">
                  <img src={imagePreview} alt="Preview" />
                  <div className="cp-preview-overlay">
                    <span className="cp-preview-name">
                      <ImageIcon />
                      {image?.name?.slice(0, 28) ?? "image"}
                    </span>
                    <button className="cp-preview-remove" onClick={removeImage}>
                      Remove
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {upload && (
            <div className="cp-upload-progress">
              <div className="cp-upload-bar">
                <div
                  className="cp-upload-fill"
                  style={{
                    width: `${progress}%`,
                  }}
                />
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="cp-footer">
            <button className="cp-btn-cancel" onClick={handleClose}>
              Cancel
            </button>
            <button
              className="cp-btn-post"
              onClick={handleSubmit}
              disabled={!title.trim() || isSubmitting}
            >
              {isSubmitting ? (
                <><div className="cp-spinner" /> Posting...</>
              ) : submitted ? (
                <span className="cp-success">✓ Posted!</span>
              ) : (
                "Post"
              )}
            </button>
          </div>

        </div>
      </div>
    </>
  );
}