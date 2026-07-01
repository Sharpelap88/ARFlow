from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import qrcode
import qrcode.image.svg
import io
import base64

router = APIRouter()

class QRGenerateRequest(BaseModel):
    card_id: str
    size: int = 10
    include_logo: bool = False

@router.post("/generate")
def generate_qr(request: QRGenerateRequest):
    try:
        # Create QR code
        qr = qrcode.QRCode(
            version=1,
            error_correction=qrcode.constants.ERROR_CORRECT_H,
            box_size=request.size,
            border=2,
        )
        
        # Build the AR experience URL
        ar_url = f"https://arflow.io/?card={request.card_id}"
        qr.add_data(ar_url)
        qr.make(fit=True)
        
        # Generate PNG
        img = qr.make_image(fill_color="#00f0ff", back_color="black")
        
        # Convert to base64
        buffer = io.BytesIO()
        img.save(buffer, format="PNG")
        img_str = base64.b64encode(buffer.getvalue()).decode()
        
        return {
            "qr_code": f"data:image/png;base64,{img_str}",
            "url": ar_url,
            "card_id": request.card_id,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate QR code: {str(e)}")

@router.get("/{card_id}")
def get_qr_for_card(card_id: str):
    # Same as generate but GET request
    return generate_qr(QRGenerateRequest(card_id=card_id))
