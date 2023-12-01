

interface StatusButtonProps {

  isActive: boolean;
  textStatus: {
    active:string,
    inactive:string
  } 
}

export function StatusButton({ isActive, textStatus}: StatusButtonProps) {

  const {active, inactive} = textStatus
  
    const statusClass = isActive ? 'c-status c-status--active' : 'c-status c-status--inactive';
    const statusText = isActive ? active : inactive;

    return (
      <div className={statusClass} >{statusText}</div>
    );

}

