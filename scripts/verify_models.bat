@echo off
chcp 65001 >nul
title DubFlow 原声译制 模型验证
echo.
echo ================================================
echo  DubFlow 原声译制 模型验证工具
echo ================================================
echo.
echo 正在检查本地模型...
echo.

python verify_models.py
