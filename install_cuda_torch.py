"""
安装 CUDA 版 PyTorch (cu124)，替换当前的 CPU 版。
适用: NVIDIA GeForce RTX 4060 + CUDA 13.2
"""
import subprocess
import sys
import os

VENV_PYTHON = os.path.join(os.path.dirname(__file__), '.venv', 'Scripts', 'python.exe')
VENV_PIP = os.path.join(os.path.dirname(__file__), '.venv', 'Scripts', 'pip.exe')

def run(cmd, capture=False):
    print(f">>> {' '.join(cmd)}")
    result = subprocess.run(cmd, capture_output=capture, text=True)
    if capture:
        return result.stdout.strip()
    return result

# Step 1: 卸载 CPU 版 torch
print("=" * 60)
print("Step 1: 卸载 CPU 版 PyTorch...")
print("=" * 60)
run([VENV_PIP, "uninstall", "-y", "torch", "torchvision", "torchaudio", "torchcodec"])

# Step 2: 安装 CUDA 版 torch
print("\n" + "=" * 60)
print("Step 2: 安装 CUDA 版 PyTorch (cu124)...")
print("=" * 60)
# 不使用 --no-deps 以确保 nvidia-* CUDA 运行时库被安装
cmd = [
    VENV_PIP, "install",
    "torch", "torchvision", "torchaudio",
    "--index-url", "https://download.pytorch.org/whl/cu124",
    "--prefer-binary"
]
run(cmd)

# Step 3: 验证
print("\n" + "=" * 60)
print("Step 3: 验证安装...")
print("=" * 60)
result = run([VENV_PYTHON, "-c", """
import torch
print(f'torch版本: {torch.__version__}')
print(f'CUDA是否可用: {torch.cuda.is_available()}')
if torch.cuda.is_available():
    print(f'GPU型号: {torch.cuda.get_device_name(0)}')
    print(f'CUDA版本: {torch.version.cuda}')
    print(f'显存: {torch.cuda.get_device_properties(0).total_memory / 1024**3:.1f} GB')
"""], capture=True)
print(result)

# Step 4: 验证 demucs 和 whisperx 导入
print("\n" + "=" * 60)
print("Step 4: 验证 demucs 导入...")
print("=" * 60)
result = run([VENV_PYTHON, "-c", "import demucs; print('demucs:', demucs.__version__)"], capture=True)
print(result)

print("\n✅ 完成！请运行 python app.py 启动应用")
