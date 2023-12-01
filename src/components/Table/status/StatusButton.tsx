interface StatusButtonProps {
  isActive: boolean;
  textStatus: {
    active: string;
    inactive: string;
  };
}

export function StatusButton({ isActive, textStatus }: StatusButtonProps) {
  const { active, inactive } = textStatus;

  const statusClass = isActive
    ? "c-status c-status--inactive"
    : "c-status c-status--active";
  const statusText = isActive ? inactive : active;

  return <div className={statusClass}>{statusText}</div>;
}
