@echo off
chcp 65001 >nul
title DubFlow 原声译制 智能配置检测工具
echo.
echo ================================================
echo  DubFlow 原声译制 智能配置检测工具
echo ================================================
echo.
echo 正在检测你的硬件配置并生成最优参数...
echo.

python detect_optimal_config.py

echo.
echo ================================================
echo 检测完成！
echo ================================================
echo.
pause
