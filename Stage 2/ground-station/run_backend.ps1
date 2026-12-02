Set-Location $PSScriptRoot
.\.venv\Scripts\Activate.ps1
Set-Location backend
py -m uvicorn app:app --host 0.0.0.0 --port 8000 --reload