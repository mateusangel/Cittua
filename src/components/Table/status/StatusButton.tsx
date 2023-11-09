

interface StatusButtonProps {

  isActive: boolean;
  textStatus: {
    ativo:string,
    inativo:string
  } 
}

export function StatusButton({ isActive, textStatus}: StatusButtonProps) {

  const {ativo, inativo} = textStatus
  
    const statusClass = isActive ? 'c-status c-status--active' : 'c-status c-status--inactive';
    const statusText = isActive ? ativo : inativo;

    return (
      <div className={statusClass} >{statusText}</div>
    );

}

