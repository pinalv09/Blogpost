import  "./ConformationModel.css"
const ConfirmationModal = ({
    title,
    desc,
    onConfirm, 
    onClose,   
    confirmBtnText
}) => {
    return (
        <div className="model-backdrop">
            <div className="model">
                <h2>{title}</h2>
                <p>{desc}</p>
                <div className="model-actions">
                    <button className="btn btn-canlogout" onClick={onClose}>Close</button>
                    <button className="btn btn-logout" onClick={onConfirm}>{confirmBtnText}</button>
                </div>
            </div>
        </div>
    );
}
export default ConfirmationModal;