import { Sheet } from './Sheet';

interface Props { title: string; body: string; action: string; onConfirm: () => void; onClose: () => void }

export const ConfirmSheet = ({ title, body, action, onConfirm, onClose }: Props) => (
  <Sheet title={title} onClose={onClose}>
    <p className="muted">{body}</p>
    <div className="btn-row">
      <button className="btn soft" onClick={onClose}>Annuller</button>
      <button className="btn danger" onClick={onConfirm}>{action}</button>
    </div>
  </Sheet>
);
