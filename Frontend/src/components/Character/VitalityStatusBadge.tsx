import React from "react";
import "../../styles/components/Character/VitalityStatusBadge.css";

interface VitalityStatusBadgeProps {
  status: "Alive" | "Dead" | "Missing" | "Undead" | "Unknown";
  showLabel?: boolean;
  animate?: boolean;
  size?: "sm" | "md" | "lg";
}

/**
 * vitality status badge component
 * visual indicator for character vitality status with color coding and animations
 *
 * features:
 * - color-coded by status (green=Alive, red=Dead, yellow=Missing, purple=Undead, gray=Unknown)
 * - optional animated pulse effect
 * - responsive sizing (small, medium, large)
 * - accessible with proper ARIA labels
 * - customizable label display
 *
 * usage:
 * <VitalityStatusBadge status="Alive" animate={true} size="md" />
 * <VitalityStatusBadge status="Dead" showLabel={false} />
 *
 * TODO: Backend Integration
 * if character vitality status updates from backend:
 * - pass status prop from character data
 * - component will automatically render correct styling
 * - example: <VitalityStatusBadge status={character.vitalityStatus} />
 */

export const VitalityStatusBadge: React.FC<VitalityStatusBadgeProps> = ({
  status,
  showLabel = true,
  animate = false,
  size = "md",
}) => {
  // vitality status properties mapping
  const statusMap = {
    Alive: {
      emoji: "✓",
      label: "Alive",
      color: "success",
      description: "Character is alive",
    },
    Dead: {
      emoji: "✕",
      label: "Dead",
      color: "error",
      description: "Character is deceased",
    },
    Missing: {
      emoji: "?",
      label: "Missing",
      color: "warning",
      description: "Character is missing",
    },
    Undead: {
      emoji: "⚔",
      label: "Undead",
      color: "info",
      description: "Character is undead",
    },
    Unknown: {
      emoji: "?",
      label: "Unknown",
      color: "default",
      description: "Status is unknown",
    },
  };

  const statusInfo = statusMap[status];

  return (
    <div
      className={`vitality-status-badge vitality-status-badge--${statusInfo.color} vitality-status-badge--${size} ${
        animate ? "vitality-status-badge--animate" : ""
      }`}
      role="status"
      aria-label={statusInfo.description}
      title={statusInfo.description}
    >
      {/* Status Indicator Dot */}
      <div className="vitality-status-badge__dot">
        <span className="vitality-status-badge__emoji">{statusInfo.emoji}</span>
      </div>

      {/* Status Label */}
      {showLabel && (
        <span className="vitality-status-badge__label">{statusInfo.label}</span>
      )}

      {/* Pulse Animation (if animated) */}
      {animate && status === "Alive" && (
        <div className="vitality-status-badge__pulse" />
      )}
    </div>
  );
};

export default VitalityStatusBadge;
