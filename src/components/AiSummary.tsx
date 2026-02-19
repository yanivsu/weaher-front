import React from "react";
import { AiSummary as AiSummaryType } from "../types/weather";
import "./AiSummary.css";

interface AiSummaryProps {
  aiSummary: AiSummaryType;
}

const AiSummary: React.FC<AiSummaryProps> = ({ aiSummary }) => {
  return (
    <div
      className="ai-summary-wrapper fade-up"
      style={{ animationDelay: "0.3s" }}
    >
      <div className="ai-card glass-card">
        <div className="ai-header">
          <span className="ai-badge">✨ AI</span>
          <h3 className="ai-title">סיכום מזג האוויר</h3>
        </div>

        <div className="ai-items">
          <div className="ai-item">
            <div className="ai-item-icon">☀️</div>
            <div className="ai-item-content">
              <span className="ai-item-label">היום</span>
              <p className="ai-item-text">{aiSummary.today}</p>
            </div>
          </div>

          <div className="ai-divider" />

          <div className="ai-item">
            <div className="ai-item-icon">🌅</div>
            <div className="ai-item-content">
              <span className="ai-item-label">מחר</span>
              <p className="ai-item-text">{aiSummary.tomorrow}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="clothing-card glass-card">
        <div className="clothing-icon">👗</div>
        <div className="clothing-content">
          <span className="clothing-label">מה ללבוש עכשיו?</span>
          <p className="clothing-text">{aiSummary.clothing}</p>
        </div>
      </div>
    </div>
  );
};

export default AiSummary;
