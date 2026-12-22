from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.database.postgresql import get_db
from app.schemas.user import (
    UserCreate, UserLogin, UserResponse, Token,
    ResetPasswordRequest, UpdateUserRoleRequest, UpdateUserStatusRequest
)
from app.services.auth_service import (
    create_user, authenticate_user, create_access_token,
    get_user_by_email, hash_password
)
from app.middleware.auth_middleware import get_current_user
from app.models.user import User, UserRole

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

@router.post("/register", response_model=Token, status_code=status.HTTP_201_CREATED)
def register(user_create: UserCreate, db: Session = Depends(get_db)):
    existing = get_user_by_email(db, user_create.email)
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email đã được sử dụng"
        )
    user = create_user(db, user_create)
    token = create_access_token({"sub": str(user.id), "role": user.role.value})
    return Token(
        access_token=token,
        user=UserResponse.model_validate(user)
    )

@router.post("/login", response_model=Token)
def login(user_login: UserLogin, db: Session = Depends(get_db)):
    user = authenticate_user(db, user_login.email, user_login.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email hoặc mật khẩu không chính xác"
        )
    token = create_access_token({"sub": str(user.id), "role": user.role.value})
    return Token(
        access_token=token,
        user=UserResponse.model_validate(user)
    )

@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    return UserResponse.model_validate(current_user)

@router.get("/users", response_model=list[UserResponse])
def get_all_users(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Chỉ Admin mới có quyền truy cập")
    users = db.query(User).order_by(User.created_at.desc()).all()
    res = []
    for u in users:
        ur = UserResponse.model_validate(u)
        if not ur.password_hint:
            ur.password_hint = "123456"
        res.append(ur)
    return res


@router.post("/users/{user_id}/reset-password")
def reset_user_password(
    user_id: int,
    payload: ResetPasswordRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Chỉ Admin mới có quyền đổi mật khẩu")
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="Không tìm thấy người dùng")
    
    new_pwd = payload.new_password.strip()
    if len(new_pwd) < 6:
        raise HTTPException(status_code=400, detail="Mật khẩu tối thiểu 6 ký tự")
    
    user.hashed_password = hash_password(new_pwd)
    user.password_hint = new_pwd
    db.commit()
    db.refresh(user)
    return {"message": "Đã đổi mật khẩu thành công", "new_password": new_pwd}


@router.put("/users/{user_id}/role", response_model=UserResponse)
def update_user_role(
    user_id: int,
    payload: UpdateUserRoleRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if current_user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Chỉ Admin mới có quyền phân quyền (Set Role)")
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="Không tìm thấy người dùng")
    if user.id == current_user.id and payload.role != UserRole.ADMIN:
        raise HTTPException(
            status_code=400,
            detail="Không thể tự hạ quyền Admin của chính tài khoản đang đăng nhập",
        )

    user.role = payload.role
    db.commit()
    db.refresh(user)
    ur = UserResponse.model_validate(user)
    if not ur.password_hint:
        ur.password_hint = "123456"
    return ur


@router.put("/users/{user_id}/status", response_model=UserResponse)
def update_user_status(
    user_id: int,
    payload: UpdateUserStatusRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if current_user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Chỉ Admin mới có quyền thay đổi trạng thái")
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="Không tìm thấy người dùng")
    if user.id == current_user.id and not payload.is_active:
        raise HTTPException(
            status_code=400,
            detail="Không thể tự vô hiệu hóa tài khoản Admin đang đăng nhập",
        )

    user.is_active = payload.is_active
    db.commit()
    db.refresh(user)
    ur = UserResponse.model_validate(user)
    if not ur.password_hint:
        ur.password_hint = "123456"
    return ur
