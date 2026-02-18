import './LogoutModal.css';

interface LogoutModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function LogoutModal({ isOpen, onConfirm, onCancel }: LogoutModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <i className="fas fa-sign-out-alt"></i>
          <h2>Confirmar Saída</h2>
        </div>
        
        <div className="modal-body">
          <p>Tem certeza de que deseja sair da aplicação?</p>
        </div>
        
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onCancel}>
            <i className="fas fa-times"></i> Cancelar
          </button>
          <button className="btn-confirm" onClick={onConfirm}>
            <i className="fas fa-check"></i> Sair
          </button>
        </div>
      </div>
    </div>
  );
}
