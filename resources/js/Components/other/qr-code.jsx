const QRCode = ({ data, className = 'w-52 h-52 object-contain' }) => {
    return (
        <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${data}`}
            alt="QR Code"
            className={className}
        />
    )
}
export default QRCode