from fastapi import APIRouter, Depends
from .. import schemas
from ..dependencies import get_current_user

router = APIRouter(prefix="/api/user", tags=["user"])

def get_menus_by_role(role: str):
    admin_menus = [
        {"path": "/dashboard", "name": "Dashboard", "component": "Dashboard", "meta": {"title": "仪表盘", "icon": "dashboard"}},
        {"path": "/system", "name": "System", "component": "Layout", "meta": {"title": "系统管理", "icon": "setting"}, "children": [
            {"path": "/system/user", "name": "UserManage", "component": "system/UserManage", "meta": {"title": "用户管理"}},
            {"path": "/system/menu", "name": "MenuManage", "component": "system/MenuManage", "meta": {"title": "菜单管理"}}
        ]}
    ]
    user_menus = [
        {"path": "/dashboard", "name": "Dashboard", "component": "Dashboard", "meta": {"title": "仪表盘", "icon": "dashboard"}}
    ]
    return admin_menus if role == "admin" else user_menus

@router.get("/info")
async def get_user_info(current_user = Depends(get_current_user)):
    return {"id": current_user.id, "username": current_user.username, "role": current_user.role}

@router.get("/menus")
async def get_menus(current_user = Depends(get_current_user)):
    menus = get_menus_by_role(current_user.role)
    return menus