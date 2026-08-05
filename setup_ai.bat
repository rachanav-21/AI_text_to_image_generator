@echo off
echo Setting up AI Server...
cd ai-server
python -m venv venv
call venv\Scripts\activate
pip install -r requirements.txt
echo Setup Complete! Run 'start_ai.bat' to launch.
pause
