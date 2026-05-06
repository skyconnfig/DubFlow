# DubFlow 原声译制 — 声随影动

## 简介
`DubFlow 原声译制`（简称 DubFlow）是一套完整的视频配音翻译工具包，旨在将 YouTube 和其他平台上的高质量视频翻译并配音成目标语言版本。

本项目结合了最前沿的 AI 技术，包括语音识别、大型语言模型翻译以及 AI 声音克隆技术，为用户提供原声保留、地道配音的卓越观看体验。

> **声随影动，原声再临** — 保持原汁原味的音色，打破语言的边界。

## 主要特点
- **视频下载**: 支持链接直接下载，包括单个视频、播放列表和频道。
- **AI 语音识别**: 基于 WhisperX，提供精确文本转换、时间轴对齐及说话人识别。
- **LLM 翻译**: 结合 GPT 等大模型，实现地道且精准的翻译。
- **AI 声音克隆**: 使用 XTTS v2 声音克隆技术，保留原作者音色生成配音。
- **自动上传**: 一键上传至 Bilibili 平台。
- **弱网优化**: 专门针对 Bilibili 上传进行了稳定性补丁处理。

## 快速开始

### 1. 环境准备
```bash
git clone <repo-url>
cd DubFlow
```

### 2. 系统依赖 (Windows)
安装 `ffmpeg` (推荐使用 `winget`):
```bash
winget install Gyan.FFmpeg
```

> **⚠️ FFmpeg 路径配置最佳实践**
> 本项目自带 `ffmpeg` 位于 `ffmpeg/ffmpeg-8.0.1-essentials_build/bin/` 目录下。
> 如遇到 `ERROR: You have requested merging of multiple formats but ffmpeg is not installed` 错误，说明 yt-dlp 找不到 ffmpeg。
>
> **关键点**：仅设置 `.env` 中的 `FFMPEG_PATH` 变量是不够的——yt-dlp 需要在系统 `PATH` 环境变量中找到 ffmpeg 的目录。代码会自动将 `FFMPEG_PATH` 所在目录注入 `PATH`，请确保：
> 1. `.env` 中 `FFMPEG_PATH` 指向 **完整路径**（含 `bin\` 目录），例如：`FFMPEG_PATH=D:\DubFlow\ffmpeg\ffmpeg-8.0.1-essentials_build\bin\ffmpeg.exe`
> 2. 如果使用系统安装的 ffmpeg，确保其安装目录（如 `C:\ffmpeg\bin`）已在系统 PATH 中

### 3. 安装 MSVC 编译工具 (Windows, TTS 需要)
TTS 没有 Windows 预编译 wheel，需要从源码编译 Cython 扩展：
```bash
winget install "Microsoft.VisualStudio.2022.BuildTools" --override "--wait --quiet --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended"
```

### 4. 安装 Python 依赖
运行自动配置脚本 (推荐):
```bash
scripts/setup_windows.bat
```

或手动分步安装（国内网络建议加 `-i https://mirrors.aliyun.com/pypi/simple/`）:

```bash
# 1. 确保没有 Git 代理冲突（如有代理设置则取消）
git config --global --unset http.proxy 2>nul
git config --global --unset https.proxy 2>nul

# 2. 安装核心依赖
pip install -r requirements.txt

# 3. 单独安装 demucs (--no-deps 避免 torchaudio 版本冲突)
pip install --no-deps git+https://github.com/facebookresearch/demucs#egg=demucs

# 4. 单独安装 whisperx (--no-deps 避免 torchaudio 版本冲突)
pip install --no-deps git+https://github.com/m-bain/whisperx.git

# 5. 安装 openai-whisper (--no-build-isolation 避免新版 setuptools 缺少 pkg_resources)
pip install --no-build-isolation openai-whisper

# 6. 安装 TTS (需先激活 MSVC 编译环境)
call "C:\Program Files (x86)\Microsoft Visual Studio\2022\BuildTools\VC\Auxiliary\Build\vcvars64.bat"
pip install --prefer-binary -i https://mirrors.aliyun.com/pypi/simple/ TTS
```

### 5. 配置文件
将 `.env.example` 复制为 `.env` 并填入必要信息（API Key, Bilibili Cookie 等）。

> **⚠️ 翻译后端配置最佳实践**
> 本项目支持多种翻译后端：`openai`、`groq`、`deepseek`、`ollama`。通过 `.env` 中的 `TRANSLATION_BACKEND` 切换。
>
> **DeepSeek API 配置要点**:
> 1. `TRANSLATION_BACKEND = 'deepseek'` — 启用 DeepSeek
> 2. `DEEPSEEK_API_KEY` — 填写你的 DeepSeek API Key
> 3. `DEEPSEEK_BASE_URL = https://api.deepseek.com` — API 地址
> 4. `DEEPSEEK_MODEL = deepseek-v4-flash` — 模型名称（DeepSeek API 完全兼容 OpenAI 格式）
>
> **注意**：`DEEPSEEK_*` 配置项必须在 `.env` 中正确定义，否则启动时会报 `NameError`。如同时设置了 `GROQ_API_KEY`，后端选择以 `TRANSLATION_BACKEND` 为准。

### 6. 启动项目
```bash
python app.py
```

## Bilibili 上传优化 (Patch)
如果你在上传过程中遇到 `KeyError: 'OK'` 或 `NoSuchUpload` 等错误（由于网络不稳定导致），请运行此补丁：
```bash
python patch_bilibili.py
```
此补丁会切换为单线程上传、增加重试次数并修复库中的响应识别逻辑。

## 许可证
本项目遵循 Apache License 2.0。

## 引用与致谢
- [WhisperX](https://github.com/m-bain/whisperX)
- [bilibili-toolman](https://github.com/mos9527/bilibili-toolman)
